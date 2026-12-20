<script setup>
defineProps({ targets: Array, preview: Boolean })
</script>

<template>
  <div class="targets">
    <span v-if="preview">Targets:</span>
    <span v-for="target in targets" :key="target" class="tag">{{ target }}</span>
  </div>
</template>

<style scoped>
.targets { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-bottom: 16px; color: var(--vp-c-text-2); font-size: 12px; line-height: 20px }
.targets .tag { padding: 1px 7px; border-radius: 5px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 500 }
</style>
