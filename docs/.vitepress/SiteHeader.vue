<script setup>
import logo from '../../resources/branding/mark.svg'
import './home.css'
import { useData } from 'vitepress'
import { VPNavBarSearch } from 'vitepress/theme'
const { isDark, page } = useData()
</script>

<template>
  <header id="top">
    <a class="brand" href="/"><img :src="logo" alt="">SurfacePHP</a>
    <VPNavBarSearch />
    <nav aria-label="Main">
      <a href="/wiki/Home">Docs</a>
      <a href="/catalog">Plugins</a>
      <a href="/studio" :aria-current="page.relativePath === 'studio.md' ? 'page' : undefined">Studio</a>
      <a href="/go">Surface Go</a>
      <a href="https://github.com/SurfacePHP/surface">GitHub ↗︎</a>
    </nav>
    <button class="theme" aria-label="Dark mode" :aria-pressed="isDark" @click="isDark = !isDark">
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
        <path v-if="!isDark" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
        <g v-else><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
      </svg>
    </button>
    <a class="download" href="https://github.com/SurfacePHP/surface/releases">Download SDK ↓</a>
  </header>
</template>
