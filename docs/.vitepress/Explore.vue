<script setup>
import { onMounted, ref } from 'vue'
import { ArrowUpRight, Camera, ScanLine, Bell, MapPin, ChartColumn, Fingerprint, CalendarDays, Terminal, Bluetooth, Monitor } from '@lucide/vue'
import mark from '../../resources/branding/mark.svg'

const gain = ref(68)
// Apply variable animation styles via Vue's CSSOM bindings after hydration.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const plugins = [
  ['camera', 'Camera', Camera], ['qr-scanner', 'QR Scanner', ScanLine],
  ['notifications', 'Notifications', Bell], ['native-maps', 'Maps', MapPin],
  ['charts', 'Charts', ChartColumn], ['biometrics', 'Biometrics', Fingerprint],
  ['calendar', 'Calendar', CalendarDays], ['terminal', 'Terminal', Terminal],
  ['ble', 'Bluetooth', Bluetooth]
]
const levels = Array.from({ length: 55 }, (_, i) =>
  Math.abs(Math.sin(i * .26) * Math.cos(i * .08)) * .75 + .25 * Math.abs(Math.cos(i * 3.6)))
</script>

<template>
  <section class="explore" id="explore">
    <h2>Explore the SDK</h2>
    <div class="tiles">
      <article class="wide">
        <h3><a href="/wiki/Native-API">Native UI <ArrowUpRight /></a></h3>
        <p>Connect a slider to a signal and watch the view update.</p>
        <div class="visual">
          <div class="wave">
            <div class="bars" aria-hidden="true">
              <i v-for="(level, i) in levels" :key="i" :style="mounted ? { height: `${4 + level * gain}%`, animationDelay: `${-i * 83}ms` } : undefined"></i>
            </div>
            <label>Gain <input type="range" v-model.number="gain"><output>{{ gain }}%</output></label>
          </div>
        </div>
      </article>
      <article>
        <h3><a href="/wiki/Hybrid">Web & Hybrid <ArrowUpRight /></a></h3>
        <p>Keep your PHP website and add native screens alongside it.</p>
        <div class="visual bridge" aria-hidden="true">
          <b><img src="/php-logo.svg" width="40" height="20" alt=""></b><i></i><img :src="mark" alt=""><i></i><b><Monitor :size="31" /></b>
        </div>
      </article>
      <article>
        <h3><a href="/go">Surface Go <ArrowUpRight /></a></h3>
        <p>Scan to open Surface Go on your phone and get the Android preview client.</p>
        <div class="visual scan" aria-hidden="true">
          <img src="/surface-go-guide.png" alt="" width="142" height="142" loading="lazy">
        </div>
      </article>
      <article class="wide">
        <h3><a href="/catalog">100 plugins <ArrowUpRight /></a></h3>
        <p>Filter by platform, explore PHP examples and copy install commands.</p>
        <div class="visual">
          <div class="icons">
            <a v-for="([slug, name, icon], index) in plugins" :key="slug" :href="`/plugins/${slug}`" :aria-label="name" :title="name" :style="mounted ? { '--delay': `${index * 800 - 7200}ms` } : undefined">
              <component :is="icon" :size="25" :stroke-width="1.6" />
            </a>
          </div>
        </div>
      </article>
      <article class="wide product" id="studio-preview">
        <h3><a href="/studio">Surface Studio <ArrowUpRight /></a></h3>
        <p>Manage projects, add plugins and run local builds from the SDK.</p>
        <div class="visual preview">
          <img src="/studio/Overview.webp" alt="Surface Studio project overview" loading="lazy">
        </div>
      </article>
      <article class="product">
        <h3><a href="/dev-client">Dev Client <ArrowUpRight /></a></h3>
        <p>See PHP changes as you save on Android or in the iOS Simulator.</p>
        <div class="visual preview client-shot">
          <img src="/dev-client.webp" alt="Dev Client pairing by QR code or server address" loading="lazy">
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.explore { padding-block: clamp(48px, 6vw, 88px) }
.tiles { margin-top: 34px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 20px }
article { grid-column: span 5; display: flex; flex-direction: column; border-radius: 20px; border: 1px solid var(--line); background: var(--vp-c-bg-alt); position: relative; padding: clamp(20px, 2.6vw, 38px); overflow: hidden }
.wide { grid-column: span 7 }
#studio-preview { scroll-margin-top: 100px }
.product { padding-bottom: 0 }
.visual.preview { align-items: start; min-height: 224px; mask-image: none; padding-top: 8px }
.preview img { position: absolute; width: 100%; border-radius: 12px 12px 0 0; border: 1px solid var(--line) }
.preview { position: relative; overflow: hidden }
.client-shot img { width: min(100%, 260px); border: 5px solid #283139; border-radius: 26px 26px 0 0 }
@media (prefers-reduced-motion: no-preference) {
  .preview img { transition: transform .25s ease-out }
  .product:is(:hover, :focus-within) img { transform: translateY(-6px) }
}
h3 a { display: flex; justify-content: space-between; align-items: center; font-size: 26px; font-weight: 550; letter-spacing: -.05em }
h3 a::after { content: ""; position: absolute; inset: 0 }
h3 svg { color: var(--accent) }
article { transition: border-color .18s }
article:is(:hover, :focus-within) { border-color: var(--accent) }
p { margin: 12px 0 24px; color: var(--muted); max-width: 46ch; text-wrap: pretty }
.visual { flex: 1; min-height: 185px; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle, var(--line) 1px, transparent 1.3px) center / 15px 15px; mask-image: linear-gradient(transparent, black 12%, black 88%, transparent); pointer-events: none }
.wave, .bridge b, .icons a, .scan img { border-radius: 15px; border: 1px solid var(--line); background: var(--paper); box-shadow: 0 8px 20px #0000000d, 0 2px 5px #0001 }
.wave { width: min(100%, 400px); padding: 16px 22px; pointer-events: auto }
.bars, label { display: flex; gap: 1%; align-items: center }
.bars { height: 78px }
.bars i { flex: 1; background: var(--accent); border-radius: 6px }
label { margin-top: 10px; gap: 14px; font: 13px var(--vp-font-family-mono) }
input { width: 0; flex: 1; cursor: pointer; appearance: auto; accent-color: var(--accent); height: 28px }
output { width: 4ch; text-align: right }
.bridge b, .icons a { display: grid; place-items: center; width: 58px; height: 58px }
.dark .bridge b img { filter: invert(1) }
.bridge > img { width: 74px; padding: 16px; background: #75e7b6; border-radius: 20px; transform: rotate(-9deg); box-shadow: 0 9px 28px #18ae6830 }
.bridge i { height: 1px; width: 16%; border-top: 2px dashed var(--accent) }
.scan img { border-radius: 10px; outline: 2px solid var(--accent); outline-offset: 6px }
.icons { display: flex; flex-wrap: wrap; max-width: 364px; justify-content: center; gap: 14px; transform: rotate(-6deg) }
.icons a { pointer-events: auto; transition: background-color .18s, color .18s }
.icons a:is(:hover, :focus-visible) { background: var(--accent); color: var(--paper) }
.icons a:nth-child(3n+2):not(:hover,:focus-visible) { color: var(--accent) }
@media (prefers-reduced-motion: no-preference) {
  .bars i { animation: equalize 1.9s ease-in-out infinite }
  .bars i:nth-child(3n) { animation-duration: 1.45s }
  .bars i:nth-child(3n+1) { animation-duration: 2.3s }
  .bridge i { position: relative }
  .bridge i::after {
    content: ""; display: block; width: 100%; height: 8px; margin-top: -5px;
    background: radial-gradient(circle at 4px, var(--accent) 3px, transparent 4px);
    animation: transfer 3.2s linear infinite;
  }
  .bridge i:last-of-type::after { animation-delay: -1.6s }
  .bridge > img { animation: receive 3.2s ease-in-out infinite }
  .scan, .icons a { position: relative }
  .scan::after {
    content: ""; position: absolute; width: 182px; height: 2px;
    background: linear-gradient(90deg, var(--accent) 6%, #43e59766 12% 88%, var(--accent) 94%);
    box-shadow: 0 0 10px #38d69480;
    animation: sweep 3.8s ease-in-out infinite;
  }
  .icons a::after {
    content: ""; position: absolute; inset: -1px; border: 1px solid var(--accent);
    border-radius: inherit; background: var(--vp-c-brand-soft); box-shadow: 0 0 18px var(--vp-c-brand-soft);
    animation: illuminate 7.2s ease-in-out var(--delay) infinite;
  }
}
@keyframes equalize {
  0%, 100% { transform: scaleY(.68) }
  26% { transform: scaleY(1) }
  55% { transform: scaleY(.38) }
  78% { transform: scaleY(.86) }
}
@keyframes transfer {
  0%, 45%, 100% { opacity: 0 }
  5%, 39% { opacity: 1 }
  0% { transform: translateX(0) }
  45%, 100% { transform: translateX(calc(100% - 8px)) }
}
@keyframes receive {
  0%, 38%, 62%, 100% { transform: rotate(-9deg) }
  50% { transform: rotate(-5deg) scale(1.06) }
}
@keyframes sweep {
  0%, 100% { transform: translateY(-70px) }
  50% { transform: translateY(70px) }
}
@keyframes illuminate {
  0%, 22%, 100% { opacity: 0 }
  10% { opacity: 1 }
}
@media(max-width: 850px) {
  .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)) }
  article, .wide { grid-column: span 1 }
  .icons { gap: 8px; width: 180px; padding-block: 24px }
  .icons a { width: 50px; height: 50px }
}
@media(max-width: 680px) {
  .tiles { grid-template-columns: minmax(0, 1fr) }
}
@media(prefers-reduced-motion: reduce) {
  .icons a, article { transition: none }
}
</style>
