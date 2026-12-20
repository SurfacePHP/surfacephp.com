<script setup>
import layeron from '../../resources/branding/layeron-black.svg'
import farlook from '../../resources/branding/farlook.webp'
</script>

<template>
  <div class="sponsors">
    <a href="https://layeron.dev"><img :src="layeron" alt="">Layeron</a>
    <a href="https://farlook.dev"><img :src="farlook" alt="">Farlook</a>
  </div>
</template>

<style scoped>
.sponsors { display: flex; flex-wrap: wrap; align-items: center; gap: .6em 1.2em; color: var(--ink); font-weight: 600 }
a { display: inline-flex; align-items: center; gap: .4em }
img { width: 1.75em; height: 1.75em; object-fit: contain }
.dark img { filter: invert(1) }
</style>
