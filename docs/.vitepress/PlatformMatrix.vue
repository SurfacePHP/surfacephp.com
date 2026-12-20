<script setup>
import { data as plugins } from './catalog.data.js'
import { platforms } from './platforms.js'
</script>

<template>
  <table class="matrix" aria-label="Plugin availability by operating system">
    <thead>
      <tr>
        <th scope="col">Plugin</th>
        <th v-for="os in platforms" :key="os" scope="col"><a :href="`/catalog?platform=${os}`">{{ os }}</a></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="plugin in plugins" :key="plugin.slug">
        <th scope="row"><a :href="`/plugins/${plugin.slug}`">{{ plugin.title }}</a></th>
        <td v-for="os in platforms" :key="os">
          <template v-if="!plugin.platforms.includes(os)">-</template>
          <strong v-else-if="plugin.version">Yes</strong>
          <span v-else>Dev</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.matrix :is(td, th) { min-width: 0; padding: 7px 10px; text-align: center; font-size: 13px }
.matrix th:first-child { position: sticky; left: 0; text-align: left; background: var(--vp-c-bg-alt) }
.matrix strong { color: var(--vp-c-brand-1) }
.matrix td { color: var(--vp-c-text-2) }
</style>
