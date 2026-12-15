<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { banner } from './banners.js'
import PluginPublisher from './PluginPublisher.vue'
import PluginBadges from './PluginBadges.vue'
const { params, frontmatter } = useData()
const repo = computed(() => `https://github.com/SurfacePHP/${params.value.slug}`)
</script>

<template>
  <div class="plugin">
    <div class="crumbs">
      <a href="/catalog">Plugins</a> /
      <a :href="`/catalog?category=${params.category}`">{{ params.category }}</a>
    </div>
    <h1><img :src="banner(params.slug)" :alt="frontmatter.title"></h1>
    <PluginPublisher :name="params.name" />
    <p>{{ frontmatter.description }}</p>
    <div class="links">
      <PluginBadges :name="params.name" :version="params.version" />
      <a :href="repo">GitHub ↗︎</a>
      <a :href="`${repo}/blob/HEAD/${params.api}`">PHP API ↗︎</a>
      <a :href="`${repo}/blob/HEAD/LICENSE`">MIT License ↗︎</a>
    </div>
  </div>
</template>

<style scoped>
.plugin :is(.crumbs, .links) { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 18px; color: var(--vp-c-text-2); font-size: 14px }
.plugin a { text-decoration: none }
.plugin a:hover { text-decoration: underline }
.plugin img { width: 100%; border-radius: 14px }
.plugin h1 { margin-top: 22px }
.plugin p { font-size: 19px; line-height: 1.5; color: var(--vp-c-text-1) }
</style>
