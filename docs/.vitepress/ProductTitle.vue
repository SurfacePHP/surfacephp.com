<script setup>
import mark from '../../resources/branding/mark.svg'
defineProps({ name: String })
</script>

<template>
  <div class="product-title">
    <img :src="mark" alt="" width="32" height="32">
    <span>Surface <b>{{ name }}</b></span>
  </div>
</template>

<style scoped>
.product-title { display: inline-flex; align-items: center; gap: 8px; font-size: 23px; font-weight: 650; letter-spacing: -.055em; line-height: 32px; margin-bottom: 28px }
.dark img { filter: invert(1) }
b { font-weight: inherit; color: var(--accent) }
</style>
