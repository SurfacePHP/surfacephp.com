<script setup>
import { computed } from 'vue'
import mark from '../../resources/branding/mark.svg'

const props = defineProps({ name: { type: String, required: true } })
const vendor = computed(() => props.name.split('/')[0])
const official = computed(() => vendor.value === 'surfacephp')
</script>

<template>
  <div class="publisher">
    By
    <a :href="official ? 'https://github.com/SurfacePHP' : `https://packagist.org/packages/${vendor}/`">
      <img v-if="official" :src="mark" alt="" width="16" height="16">
      {{ official ? 'SurfacePHP' : vendor }}
    </a>
  </div>
</template>

<style scoped>
.publisher, .publisher a { display: flex; align-items: center; gap: 5px; font-size: 14px; line-height: 22px; color: var(--vp-c-text-2) }
.publisher a { position: relative; color: var(--vp-c-text-1); font-weight: 500; text-decoration: none }
.publisher a:hover { color: var(--vp-c-brand-1) }
.dark .publisher img { filter: invert(1) }
</style>
