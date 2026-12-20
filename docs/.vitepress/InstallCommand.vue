<script setup>
import { onUnmounted, ref, useId } from 'vue'
import { Check, Copy } from '@lucide/vue'

const props = defineProps({ method: String, command: String, label: String })
const id = useId()
const code = ref(null)
const feedback = ref('')
let timer

async function copy() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(props.command)
    feedback.value = 'Copied!'
  } catch {
    window.getSelection()?.selectAllChildren(code.value)
    feedback.value = 'Copy manually'
  }
  timer = setTimeout(() => feedback.value = '', 2000)
}

function fallback() {
  if (!('CommandEvent' in window)) copy()
}

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <div class="install">
    <code ref="code" :id="id" @command="copy">{{ command }}</code>
    <button type="button" command="--copy" :commandfor="id" @click="fallback"
      :aria-label="label || `Copy ${method} install command`" :title="label || `Copy ${method} install command`">
      <Check v-if="feedback === 'Copied!'" aria-hidden="true" :size="17" />
      <Copy v-else aria-hidden="true" :size="17" />
    </button>
    <span role="status">{{ feedback }}</span>
  </div>
</template>

<style scoped>
.install { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 10px; border: 1px solid var(--line); background: var(--vp-c-bg-alt); border-radius: 9px; padding-left: 14px }
code { overflow-wrap: anywhere; letter-spacing: -.04em; padding-block: 6px }
button { padding: 14px }
button:hover { color: var(--accent) }
[role=status] { position: absolute; bottom: calc(100% + 2px); right: 0; font-size: 12px; line-height: 22px; background: var(--paper) }
</style>
