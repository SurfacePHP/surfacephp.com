<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { banner } from './banners.js'
import PluginPublisher from './PluginPublisher.vue'
import PluginBadges from './PluginBadges.vue'
import { platforms } from './platforms.js'
const { params, frontmatter } = useData()
const repo = computed(() => `https://github.com/SurfacePHP/${params.value.slug}`)
</script>

<template>
  <div class="plugin">
    <div class="crumbs">
      <a href="/catalog">Plugins</a> /
      <a :href="`/catalog?category=${params.category}`">{{ params.category }}</a>
    </div>
    <h1><img v-if="banner(params.slug)" :src="banner(params.slug)" :alt="frontmatter.title"><template v-else>{{ frontmatter.title }}</template></h1>
    <PluginPublisher :name="params.name" />
    <p>{{ frontmatter.description }}</p>
    <div class="links">
      <PluginBadges :name="params.name" :version="params.version" />
      <a href="/plugin-platforms">Compare plugins</a>
      <template v-if="params.version">
      <a :href="repo">GitHub ↗︎</a>
      <a :href="`${repo}/blob/HEAD/${params.api}`">PHP API ↗︎</a>
      <a :href="`${repo}/blob/HEAD/LICENSE`">MIT License ↗︎</a>
      </template>
    </div>
    <table class="support" aria-label="Platform support">
      <thead><tr><th scope="col">Platform</th><th scope="col">Support</th></tr></thead>
      <tbody>
        <tr v-for="os in platforms" :key="os">
          <th scope="row"><a :href="`/catalog?platform=${os}`">{{ os }}</a></th>
          <td>
            <span v-if="!params.platforms.includes(os)">Unavailable</span>
            <span v-else-if="!params.version">In development</span>
            <strong v-else>Supported</strong>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.plugin :is(.crumbs, .links) { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 18px; color: var(--vp-c-text-2); font-size: 14px }
.plugin a { text-decoration: none }
.plugin a:hover { text-decoration: underline }
.plugin img { width: 100%; border-radius: 14px }
.plugin h1 { margin-top: 22px }
.plugin p { font-size: 19px; line-height: 1.5; color: var(--vp-c-text-1) }
.plugin .support { display: table; width: 100%; margin-top: 24px; font-size: 14px }
.plugin .support :is(th, td) { min-width: 0; padding: 8px 14px; text-align: left }
.support tbody th { background: transparent; font-weight: 500 }
.support td { color: var(--vp-c-text-2) }
.plugin .support strong { color: var(--vp-c-brand-1) }
</style>
