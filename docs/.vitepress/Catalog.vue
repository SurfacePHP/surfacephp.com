<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { ArrowUpRight, Check, Copy, Plus, Search, Puzzle, X } from '@lucide/vue'
import PluginPublisher from './PluginPublisher.vue'
import PluginBadges from './PluginBadges.vue'
import PluginPlatforms from './PluginPlatforms.vue'
import { platforms } from './platforms.js'
import { data as packages } from './catalog.data.js'
import { icons } from './pluginIcons.js'

const categories = [...new Set(packages.map(item => item.category))].sort()
const category = ref('')
const collections = {
  all: ['All', () => true],
  main: ['Main catalog', item => item.source !== 'extra'],
  extra: ['Extra catalog', item => item.source === 'extra'],
  sdk: ['Built into SDK', item => item.source === 'sdk'],
  go: ['Surface Go', item => item.go]
}
const collection = ref('all')
const selected = ref([])
const search = ref('')
const reverse = ref(false)
const pageSize = 12
const page = ref(1)
const directory = ref(null)
const copied = ref('')
const fallback = ref('')
let timer

onMounted(() => {
  const params = new URLSearchParams(location.search)
  search.value = params.get('q') || ''
  if (Object.hasOwn(collections, params.get('collection'))) collection.value = params.get('collection')
  selected.value = platforms.filter(os => params.getAll('platform').includes(os))
  if (categories.includes(params.get('category'))) category.value = params.get('category')
  reverse.value = params.get('sort') === 'desc'
  const requested = Number(params.get('page'))
  if (Number.isInteger(requested) && requested > 0) page.value = Math.min(requested, pageCount.value)
})

watch([search, category, selected, collection, reverse], () => { page.value = 1 }, { flush: 'sync' })
watch([search, category, selected, collection, reverse, page], () => {
  const url = new URL(location.href)
  url.searchParams.delete('platform')
  for (const os of selected.value) url.searchParams.append('platform', os)
  for (const [key, value] of Object.entries({ q: search.value, category: category.value, collection: collection.value === 'all' ? '' : collection.value, sort: reverse.value ? 'desc' : '' })) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  if (page.value > 1) url.searchParams.set('page', page.value)
  else url.searchParams.delete('page')
  history.replaceState(history.state, '', url)
})

const matches = computed(() => {
  const query = search.value.trim().toLowerCase()
  return packages.filter(item => collections[collection.value][1](item) && selected.value.every(os => item.platforms.includes(os)) &&
    `${item.name} ${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query))
})
const results = computed(() => {
  const items = matches.value.filter(item => !category.value || item.category === category.value)
  return reverse.value ? items.reverse() : items
})
const pageCount = computed(() => Math.max(1, Math.ceil(results.value.length / pageSize)))
const visible = computed(() => results.value.slice((page.value - 1) * pageSize, page.value * pageSize))

async function showPage(number) {
  page.value = number
  await nextTick()
  directory.value.focus({ preventScroll: true })
  directory.value.scrollIntoView({ block: 'start' })
}

async function copy({ name, slug }) {
  clearTimeout(timer)
  copied.value = fallback.value = ''
  try {
    await navigator.clipboard.writeText(`surface plugin add ${slug}`)
    copied.value = name
    timer = setTimeout(() => copied.value = '', 1800)
  } catch {
    fallback.value = name
  }
}

const submission = ref(null)

function dismissBackdrop(event) {
  const dialog = event.currentTarget
  if ('closedBy' in dialog) return
  const { left, right, top, bottom } = dialog.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    dialog.close()
  }
}

function submit(event) {
  const data = new FormData(event.currentTarget)
  const issue = new URL('https://github.com/SurfacePHP/surface/issues/new')
  issue.searchParams.set('title', `[Plugin submission] ${data.get('package')}`)
  issue.searchParams.set('body', [
    `Composer package: ${data.get('package')}`,
    `Repository: ${data.get('repository')}`,
    `Platforms: ${data.get('platforms')}`,
    data.get('description')
  ].join('\n\n'))
  window.location.assign(issue)
}
</script>

<template>
  <div class="surface">
    <main class="catalog">
      <h1>Plugin <em>catalog.</em></h1>
      <p>SurfacePHP 1.0.0 · 84 plugins in the <a href="/guide/plugins#main-catalog">full SDK kit</a> and 16 in the <a href="/guide/plugins#extra-catalog">extra catalog</a>.</p>
      <button class="submit-plugin" aria-haspopup="dialog" @click="submission.showModal()">
        <Plus :size="17" /> Submit a plugin
      </button>
      <dialog ref="submission" aria-labelledby="submit-title" closedby="any" @click.self="dismissBackdrop">
        <div class="dialog-heading">
          <h2 id="submit-title">Submit a plugin</h2>
          <button type="button" aria-label="Close" @click="submission.close()"><X :size="20" /></button>
        </div>
        <form @submit.prevent="submit">
          <p>Sign in to GitHub to review and create a public issue. We review each plugin before listing it.</p>
          <label for="package">Composer package</label>
          <input autofocus required id="package" name="package" placeholder="vendor/package" maxlength="100" pattern="[a-z0-9][a-z0-9._\-]*/[a-z0-9][a-z0-9._\-]*">
          <label for="repository">Public repository URL</label>
          <input required id="repository" name="repository" type="url" pattern="https://.+" placeholder="https://github.com/owner/project" maxlength="200">
          <label for="platforms">Supported platforms</label>
          <input required id="platforms" name="platforms" maxlength="100" pattern=".*\S.*" placeholder="Linux, Android">
          <label for="description">What does your plugin do?</label>
          <textarea required id="description" name="description" rows="3" maxlength="350"></textarea>
          <button>Continue to GitHub →</button>
        </form>
      </dialog>
      <div class="directory" ref="directory" tabindex="-1">
        <aside>
          <strong>Categories</strong>
          <div class="categories">
            <button v-for="group in ['', ...categories]" :key="group" :aria-pressed="category === group" @click="category = group">
              {{ group || 'All plugins' }}
              <small>{{ matches.filter(item => !group || item.category === group).length }}</small>
            </button>
          </div>
          <div class="resources">
            <a href="/guide/plugins">Installation guide <ArrowUpRight :size="16" /></a>
            <a href="/plugin-platforms">Platform support <ArrowUpRight :size="16" /></a>
          </div>
        </aside>
        <section aria-label="Plugins">
          <div class="collections" role="group" aria-label="Plugin collection">
            <button v-for="([label, test], key) in collections" :key="key" :aria-pressed="collection === key" @click="collection = key">
              {{ label }} <small>{{ packages.filter(test).length }}</small>
            </button>
          </div>
          <div class="filters">
            <div class="query">
              <Search :size="19" />
              <input aria-label="Search plugins" v-model="search" type="search" placeholder="Search plugins…">
            </div>
            <select v-model="reverse" aria-label="Sort plugins">
              <option :value="false">Name A-Z</option>
              <option :value="true">Name Z-A</option>
            </select>
          </div>
          <fieldset class="platforms">
            <legend>Platforms</legend>
            <label v-for="os in platforms" :key="os">
              <input v-model="selected" type="checkbox" name="platform" :value="os">{{ os }}
            </label>
          </fieldset>
          <div class="count">
            <span role="status">{{ results.length }} {{ results.length === 1 ? 'plugin' : 'plugins' }}<template v-if="pageCount > 1"> · Page {{ page }} of {{ pageCount }}</template></span>
            <button v-if="search || category || selected.length || collection !== 'all'" @click="search = ''; category = ''; selected = []; collection = 'all'">Reset filters</button>
          </div>
          <ul>
            <li v-for="item in visible" :key="item.slug">
              <article>
                <div class="heading">
                  <div class="icon"><component :is="icons[item.slug] || Puzzle" :size="25" :stroke-width="1.7" /></div>
                  <PluginBadges :name="item.name" :version="item.version" />
                </div>
                <h2><a :href="`/plugins/${item.slug}`">{{ item.title }} <ArrowUpRight :size="18" /></a></h2>
                <PluginPublisher :name="item.name" />
                <p>{{ item.description }}</p>
                <PluginPlatforms :targets="item.platforms" />
                <div class="meta">
                  <span>{{ item.category }} · {{ item.source === 'extra' ? 'Extra' : item.source === 'sdk' ? 'SDK' : 'Main' }}</span>
                  <button :aria-label="`Copy install command for ${item.title}`" :title="`surface plugin add ${item.slug}`" @click="copy(item)">
                    <Check v-if="copied === item.name" :size="15" /><Copy v-else :size="15" />
                    <span aria-live="polite">{{ copied === item.name ? 'Copied' : 'Install' }}</span>
                  </button>
                </div>
                <code v-if="fallback === item.name">surface plugin add {{ item.slug }}</code>
              </article>
            </li>
          </ul>
          <nav v-if="pageCount > 1" class="pagination" aria-label="Plugin pages">
            <button :disabled="page === 1" aria-label="Previous page" @click="showPage(page - 1)">←</button>
            <button v-for="number in pageCount" :key="number" :aria-current="number === page ? 'page' : undefined" @click="showPage(number)">{{ number }}</button>
            <button :disabled="page === pageCount" aria-label="Next page" @click="showPage(page + 1)">→</button>
          </nav>
          <p v-if="!results.length">No matching plugins. Try another name or reset the filters.</p>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.catalog { margin: auto; padding: 70px 0 80px; min-height: 100vh; position: relative }
.catalog h1 { font-size: clamp(40px, 5vw, 66px); font-weight: 550; line-height: 1.1; letter-spacing: -.06em }
p { margin: 16px 0; color: var(--muted) }
p a, li a:hover { color: var(--accent) }
.submit-plugin, form button { cursor: pointer; border-radius: 7px; padding: 11px 22px; background: var(--ink); color: var(--paper); width: fit-content; display: flex; align-items: center; gap: 8px }
.submit-plugin { margin: 24px 0 36px }
@media (min-width: 740px) {
  .submit-plugin { position: absolute; top: 82px; right: 0; margin: 0 }
  .catalog > h1 { margin-bottom: 12px }
  .catalog > p { margin-bottom: 36px }
}
dialog { margin: auto; width: min(500px, 92vw); max-height: 90dvh; padding: clamp(18px, 4vw, 28px); color: var(--ink); background: var(--paper); border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 18px 60px #0003 }
dialog:modal { overscroll-behavior: contain }
dialog::backdrop { background: #0008; overflow: hidden; overscroll-behavior: contain }
.dialog-heading { display: flex; align-items: center; justify-content: space-between }
.catalog .dialog-heading h2 { margin: 0; font-size: 26px; letter-spacing: -.04em }
.dialog-heading button { display: grid; place-items: center; width: 40px; height: 40px; margin: -6px; border-radius: 8px }
.dialog-heading button:hover { background: var(--vp-c-bg-alt) }
dialog p { margin-top: 10px; font-size: 14px; line-height: 1.5 }
dialog textarea { display: block; resize: vertical }
label { display: block; font-weight: 500; margin: 16px 0 6px }
input, textarea, select { width: 100%; background: var(--paper); border: 1px solid var(--line); padding: 12px; border-radius: 10px; font: inherit }
:is(input, textarea, select, li a):focus-visible { outline: 2px solid var(--accent) }
.directory { display: grid; grid-template-columns: 204px minmax(0, 1fr); gap: 4vw; border-top: 1px solid var(--line); padding-top: 36px }
.directory:focus { outline: none }
.catalog .pagination { gap: 6px; justify-content: center; flex-wrap: wrap; margin-top: 36px }
.pagination button { width: 42px; height: 42px; border: 1px solid var(--line); border-radius: 8px }
.pagination button:disabled { opacity: .4; cursor: default }
.pagination button:enabled:hover { border-color: var(--accent) }
.pagination [aria-current] { color: var(--paper); background: var(--accent) }
aside { align-self: start; position: sticky; top: 24px; font-size: 15px }
.categories { margin-block: 16px 24px }
.categories button, .resources a, .heading, .meta, .count, h2 a { display: flex; justify-content: space-between; align-items: center; gap: 6px }
.categories button { padding: 10px 12px; width: 100%; color: var(--muted); border-radius: 8px }
.categories button:hover { background: var(--vp-c-bg-alt) }
.categories button[aria-pressed=true] { color: var(--accent); background: var(--vp-c-brand-soft); font-weight: 550 }
.resources { padding-top: 16px; border-top: 1px solid var(--line) }
.resources a { padding-block: 7px }
.resources a:hover, .count button, .meta button:hover { color: var(--accent) }
.filters { display: grid; grid-template-columns: minmax(0, 1fr) 140px; gap: 12px }
.collections { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px }
.collections button { font-size: 14px; padding: 8px 11px; border-radius: 8px; color: var(--muted); border: 1px solid var(--line) }
.collections small { margin-left: 3px; font-variant-numeric: tabular-nums }
.collections button:hover, .collections button[aria-pressed=true] { color: var(--accent); background: var(--vp-c-brand-soft); border-color: var(--accent) }
.query { position: relative }
.query svg { position: absolute; top: 16px; left: 16px; color: var(--muted) }
.query input { padding-left: 46px }
.count { flex-wrap: wrap; gap: 8px 16px; color: var(--muted); font-size: 14px; margin-block: 18px }
.platforms { display: flex; flex-wrap: wrap; gap: 8px; border: 0; margin: 18px 0 0; padding: 0; min-width: 0; font-size: 14px }
.platforms legend { padding: 0; margin-bottom: 8px; font-weight: 550 }
.platforms label { margin: 0; padding: 7px 12px; border: 1px solid var(--line); border-radius: 8px; display: flex; align-items: center; gap: 7px; cursor: pointer }
.platforms label:hover, .platforms label:has(:checked) { border-color: var(--accent); color: var(--accent); background: var(--vp-c-brand-soft) }
.platforms input { width: 15px; height: 15px; accent-color: var(--accent); appearance: auto; padding: 0; cursor: pointer }
select { appearance: auto }
form button { margin-top: 16px }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 268px), 1fr)); gap: 18px }
article { position: relative; display: flex; flex-direction: column; height: 100%; border: 1px solid var(--line); border-radius: 16px; padding: 22px 22px 8px; background: linear-gradient(150deg, var(--vp-c-bg-alt), var(--paper) 55%) }
article:has(a:is(:hover, :focus-visible)) { border-color: var(--accent) }
.icon { display: grid; place-items: center; width: 47px; height: 47px; background: var(--vp-c-brand-soft); color: var(--accent); border-radius: 12px }
.catalog h2 { font-size: 21px; line-height: 1.2; margin: 22px 0 6px; letter-spacing: -.045em }
h2 a::after { content: ''; position: absolute; inset: 0 }
article p { font-size: 15px; flex: 1; margin: 10px 0 22px }
.meta { border-top: 1px solid var(--line); padding-top: 4px; min-height: 49px; font-size: 13px; color: var(--muted) }
.meta button { position: relative; display: flex; align-items: center; gap: 6px; min-height: 44px; color: var(--ink) }
article code { position: relative; user-select: all; overflow-wrap: anywhere }
@media (max-width: 900px) {
  .directory { grid-template-columns: minmax(0, 1fr); gap: 18px; padding-top: 18px }
  aside { position: static }
  aside strong { display: none }
  .categories, .resources { display: flex; flex-wrap: wrap; margin: 0; gap: 6px; border: 0 }
  .categories button { width: auto; font-size: 14px; padding: 8px }
  .resources { gap: 18px; font-size: 14px; padding-top: 6px }
}
@media (max-width: 620px) {
  .filters { grid-template-columns: minmax(0, 1fr) 116px; font-size: 14px }
  .platforms { display: grid; grid-template-columns: repeat(3, 1fr); font-size: 13px; gap: 5px }
  .platforms label { padding: 9px 5px; justify-content: center; gap: 4px }
}
</style>
