<script setup>
import logo from '../../resources/branding/mark.svg'
import layeron from '../../resources/branding/layeron-black.svg'

const repo = 'https://github.com/SurfacePHP/surface'
</script>

<template>
  <footer>
    <div class="columns">
      <div class="identity">
        <a class="brand" href="/"><img :src="logo" alt="">SurfacePHP</a>
        <a class="sponsor" href="https://layeron.dev">Funded by <img :src="layeron" alt=""><strong>Layeron</strong></a>
      </div>
      <div>
        <strong>Build</strong>
        <a href="/wiki/Getting-Started">Getting started</a>
        <a href="/studio">Surface Studio</a>
        <a href="/wiki/Native-API">Native API</a>
        <a href="/wiki/Hybrid">Web & Hybrid</a>
        <a href="/go">Surface Go</a>
        <a href="/dev-client">Dev Client</a>
      </div>
      <div>
        <strong>Resources</strong>
        <a href="/catalog">Plugin catalog</a>
        <a href="/plugin-platforms">Platform support</a>
        <a :href="repo + '/releases'">SDK releases ↗︎</a>
        <a href="/wiki/Roadmap">Roadmap</a>
      </div>
      <div>
        <strong>Community</strong>
        <a href="/stats">Project stats</a>
        <a :href="repo">GitHub ↗︎</a>
        <a href="https://github.com/SurfacePHP/surfacephp.com">Website source ↗︎</a>
        <a :href="repo + '/issues'">Report an issue ↗︎</a>
        <a href="https://opencollective.com/surfacephp">Open Collective ↗︎</a>
      </div>
    </div>
    <div class="base">
      <span>© {{ new Date().getFullYear() }} SurfacePHP</span>
      <a :href="repo + '/blob/main/LICENSE'">MIT License</a>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>
</template>

<style scoped>
footer { border-top: 1px solid var(--line); color: var(--muted); font-size: 14px }
.columns { display: grid; grid-template-columns: 2fr repeat(3, 1fr); gap: 32px; padding-block: 64px }
.columns > div { display: flex; flex-direction: column; align-items: start; gap: 10px }
.brand, strong { color: var(--ink) }
.columns > div > strong { margin-bottom: 8px; font-weight: 600 }
.sponsor, .base { display: flex; align-items: center }
.sponsor img { width: 24px; margin: 0 4px 0 8px }
.dark .sponsor img { filter: invert(1) }
.base { border-top: 1px solid var(--line); padding-block: 24px; gap: 24px; font-size: 13px; flex-wrap: wrap }
.base a:last-child { margin-left: auto }
@media (max-width: 820px) {
  .columns { grid-template-columns: repeat(3, 1fr); padding-block: 40px }
  .identity { grid-column: 1 / -1 }
}
@media (max-width: 580px) {
  .columns { grid-template-columns: repeat(2, 1fr); gap: 28px 12px }
  .base { gap: 12px }
}
</style>
