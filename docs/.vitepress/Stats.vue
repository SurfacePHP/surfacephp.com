<script setup>
import { computed, onMounted, ref } from 'vue'
import { ArrowUpRight, Download, Package, Smartphone, Star } from '@lucide/vue'
import { data as snapshot } from './stats.data.js'
import { githubStats } from '../stats/collect.mjs'

const data = ref(snapshot)
const product = ref('surface')
const offline = ref(false)
const github = 'https://github.com/SurfacePHP'
const packagist = 'https://packagist.org/packages/surfacephp/surface'
const fmt = n => n.toLocaleString('en-US')
const total = row => Object.values(row.counts).reduce((sum, n) => sum + n, 0)
const downloads = rows => rows.reduce((sum, row) => sum + total(row), 0)
const metrics = computed(() => [
  [Star, 'GitHub stars', data.value.stars, `${github}/surface`],
  [Download, 'SDK downloads', downloads(data.value.surface), `${github}/surface/releases`],
  [Smartphone, 'Surface Go downloads', downloads(data.value.go), `${github}/go/releases`],
  [Package, 'SDK via Packagist', data.value.downloads['surfacephp/surface'], packagist]
])
const releases = computed(() => data.value[product.value])
const platforms = computed(() => {
  const counts = {}
  for (const row of releases.value) {
    for (const [name, count] of Object.entries(row.counts)) counts[name] = (counts[name] || 0) + count
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
})

onMounted(async () => {
  try {
    const response = await fetch('/api/stats', { priority: 'low', signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error()
    const update = await response.json()
    if (!update.surface) Object.assign(update, await githubStats())
    if (update.updated > data.value.updated) data.value = { ...snapshot, ...update }
    offline.value = !update.downloads
  } catch {
    offline.value = true
  }
})
</script>

<template>
  <div class="surface">
    <main class="stats">
      <div class="row title">
        <h1>Project <em>stats.</em></h1>
        <small>{{ offline ? 'Saved snapshot' : 'Updated' }} · <time :datetime="offline ? snapshot.updated : data.updated">{{ (offline ? snapshot.updated : data.updated).slice(0, 16).replace('T', ' ') }} UTC</time></small>
      </div>
      <div class="metrics">
        <a v-for="[icon, label, count, href] in metrics" :key="label" :href="href">
          <div class="row"><component :is="icon" :size="21" /><ArrowUpRight :size="16" /></div>
          <strong>{{ fmt(count) }}</strong>{{ label }}
        </a>
      </div>
      <section>
        <div class="row">
          <h2>GitHub downloads</h2>
          <div class="switch">
            <button v-for="(label, key) in { surface: 'SDK', go: 'Surface Go' }" :key="key" :aria-pressed="product === key" @click="product = key">{{ label }}</button>
          </div>
        </div>
        <div class="charts">
          <div>
            <h3>By release</h3>
            <a v-for="row in releases" :key="row.tag" class="bar" :href="`${github}/${product}/releases/tag/${row.tag}`">
              <span>{{ row.tag }}</span>
              <div><i :style="{width: `${100 * total(row) / Math.max(1, ...releases.map(total))}%`}"></i></div>
              <b>{{ fmt(total(row)) }}</b>
            </a>
          </div>
          <div>
            <h3>By platform</h3>
            <div v-for="[name, count] in platforms" :key="name" class="row platform">
              <span>{{ name }}</span>
              <small>{{ Math.round(count * 100 / Math.max(1, downloads(releases))) }}%</small>
              <b>{{ fmt(count) }}</b>
            </div>
          </div>
        </div>
        <p>Lifetime downloads of release binaries only. Installer scripts, manifests and checksums are excluded. Downloads are not unique users.</p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.stats { padding: clamp(40px, 6vw, 76px) 0; font-variant-numeric: tabular-nums }
.stats h1 { font-size: clamp(42px, 5vw, 68px); margin: 0 }
.row { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap }
.metrics, .charts { display: grid; gap: 18px; margin-block: 32px }
.metrics { grid-template-columns: repeat(4, 1fr) }
.metrics a, .charts > div { padding: clamp(18px, 2vw, 30px); border-radius: 16px; border: 1px solid var(--line); background: var(--vp-c-bg-alt) }
.metrics a { font-size: 15px; color: var(--muted) }
.metrics a:hover { border-color: var(--accent) }
.metrics svg:first-child, .bar:hover { color: var(--accent) }
.metrics strong { display: block; margin: 26px 0 4px; font-size: clamp(32px, 4vw, 54px); line-height: 1; font-weight: 550; letter-spacing: -.06em; color: var(--ink) }
section { border-top: 1px solid var(--line); padding-block: 42px }
.stats h2 { font-size: clamp(28px, 3vw, 38px); margin: 0 }
h3 { font-size: 20px; font-weight: 550; margin-bottom: 16px }
.switch { display: flex; padding: 4px; background: var(--vp-c-bg-soft); border-radius: 10px }
button { font-size: 14px; padding: 8px 14px; border-radius: 7px }
button[aria-pressed=true] { color: var(--paper); background: var(--ink) }
.charts { grid-template-columns: 3fr 2fr }
.bar { display: grid; grid-template-columns: 5em 1fr auto; gap: 18px; align-items: center; min-height: 40px }
.bar div { background: var(--line); border-radius: 5px }
.bar i { display: block; height: 9px; background: var(--accent); border-radius: inherit }
b { font-weight: 550; min-width: 3ch; text-align: right }
.platform { padding-block: 12px; border-bottom: 1px solid var(--line) }
.platform small { margin-left: auto }
p { color: var(--muted); font-size: 14px }
@media(max-width: 860px) {
  .metrics { grid-template-columns: repeat(2, 1fr); gap: 10px }
  .charts { grid-template-columns: 1fr }
}
@media(max-width: 480px) {
  .bar { font-size: 14px; gap: 8px }
  .metrics a { padding: 14px; font-size: 13px }
}
</style>
