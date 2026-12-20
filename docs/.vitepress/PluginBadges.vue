<script>
import { shallowRef } from 'vue'
import { data as snapshot } from './stats.data.js'

const downloads = shallowRef(snapshot.downloads)
let pending
async function refresh() {
  const response = await fetch('/api/stats', { priority: 'low', signal: AbortSignal.timeout(10000) })
  if (!response.ok) return
  const stats = await response.json()
  if (stats.downloads && stats.updated > snapshot.updated) {
    downloads.value = { ...snapshot.downloads, ...stats.downloads }
  }
}
</script>

<script setup>
import { onMounted } from 'vue'
import { Download } from '@lucide/vue'

defineProps({ name: String, version: String })
onMounted(() => {
  pending ??= refresh().catch(() => {}).finally(() => { pending = null })
})
</script>

<template>
  <div class="badges">
    <small v-if="downloads[name] != null" title="Total downloads on Packagist">
      <Download :size="13" aria-hidden="true" />
      {{ downloads[name].toLocaleString('en-US') }}<span class="visually-hidden"> downloads on Packagist</span>
    </small>
    <small>{{ version ? `v${version}` : 'In development' }}</small>
  </div>
</template>

<style scoped>
.badges, small { display: flex; align-items: center; gap: 6px }
small { font: 12px/16px var(--vp-font-family-mono); color: var(--vp-c-text-2); border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); padding: 4px 9px; border-radius: 99px }
</style>
