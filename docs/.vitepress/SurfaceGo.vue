<script setup>
import { ref } from 'vue'
import { Download, ArrowRight, ScanLine, Terminal, RefreshCw } from '@lucide/vue'
import mark from '../../resources/branding/mark.svg'

const release = 'https://github.com/SurfacePHP/go/releases/download/v0.3.0/'
const message = ref('Hello, PHP!')
const usb = ref(true)
</script>

<template>
  <div class="surface">
    <main>
      <section class="hero">
        <div>
          <div class="wordmark"><img :src="mark" alt="">Surface <span>Go</span></div>
          <h1>Save on desktop.<br><em>See it on Android.</em></h1>
          <p>Preview a native PHP app on your phone as you edit. Pair once and see changes without rebuilding the APK.</p>
          <div class="actions">
            <a class="start" :href="release + 'surface-go-0.3.0.apk'"><Download :size="18" /> Download APK</a>
            <a href="#pair">Pair a device <ArrowRight :size="18" /></a>
          </div>
          <a class="releases" href="https://github.com/SurfacePHP/go/releases">v0.3.0 · All releases and checksums ↗︎</a>
        </div>
        <div class="preview">
          <div class="device" aria-hidden="true">
            <img :src="mark" alt="">
            <strong>{{ message }}</strong>
          </div>
          <div class="editor">
            <label for="greeting">Try live reload · Edit the text</label>
            <div>new Text('title', '<input id="greeting" v-model="message" maxlength="22" spellcheck="false">')</div>
          </div>
        </div>
      </section>
      <section id="pair">
        <h2>Pair your phone</h2>
        <div class="steps">
          <article>
            <Terminal />
            <h3>Start the preview</h3>
            <p>With the <a href="/wiki/Getting-Started">SDK installed</a>, run this in your native project.</p>
            <div class="switch">
              <button :aria-pressed="usb" @click="usb = true">USB</button>
              <button :aria-pressed="!usb" @click="usb = false">Wi-Fi</button>
            </div>
            <pre><code>{{ usb ? 'adb reverse tcp:8765 tcp:8765\nsurface go .' : 'surface go . --host <LAN-IP>' }}</code></pre>
            <small>{{ usb ? 'Connect the phone with USB debugging enabled.' : 'Use a trusted network. Replace <LAN-IP> with your computer’s local IP address.' }}</small>
          </article>
          <article>
            <ScanLine />
            <h3>Scan the QR code</h3>
            <p>Open Surface Go on Android and scan the code in your terminal. You can also enter the preview URL and pairing token manually.</p>
            <a href="/wiki/Surface-Go">Connection guide →</a>
          </article>
          <article>
            <RefreshCw />
            <h3>Edit and save</h3>
            <p>PHP runs on your computer. Your phone renders the native interface and sends taps back to PHP. Compatible signal values survive a reload.</p>
            <a href="/catalog">Browse plugins →</a>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: 1fr 1fr; gap: 4vw; align-items: center; padding-block: clamp(48px, 6vw, 90px) }
.wordmark, .actions, .actions a { display: flex; align-items: center; gap: 7px }
.wordmark { font-size: 24px; font-weight: 650; letter-spacing: -.06em; margin-bottom: 30px }
.wordmark img { width: 34px }
.dark .wordmark img { filter: invert(1) }
.wordmark span, article a, article svg, .actions a:last-child:hover { color: var(--accent) }
.hero h1 { font-size: clamp(45px, 5.25vw, 76px); line-height: 1.07 }
p { color: var(--muted); line-height: 1.6; margin: 16px 0 22px; text-wrap: pretty }
.hero p { font-size: 19px; max-width: 42ch }
.actions { gap: 22px; flex-wrap: wrap; padding-block: 8px 16px }
.releases { color: var(--muted); font-size: 14px }
.preview { border-radius: 26px; padding: 40px 12px; display: grid; justify-items: center; background: radial-gradient(circle, var(--line) 1px, transparent 1.2px) center / 16px 16px, var(--vp-c-bg-alt) }
.device { display: flex; flex-direction: column; gap: 18px; align-items: center; justify-content: center; width: min(246px, 90%); height: 426px; border-radius: 42px; border: 6px solid #353535; background: #111; color: white; box-shadow: 0 18px 32px #0002; position: relative; padding-bottom: 70px }
.device::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: #343434; position: absolute; top: 12px }
.device img { width: 66px; filter: brightness(0) saturate(100%) invert(85%) sepia(38%) saturate(600%) hue-rotate(93deg) }
.device strong { font-size: 26px; line-height: 1.1; letter-spacing: -.045em; overflow-wrap: anywhere; max-width: 85%; text-align: center; min-height: 2.2em }
.editor { position: relative; width: min(100%, 380px); margin-top: -98px; border: 1px solid var(--line); background: var(--paper); box-shadow: 0 15px 40px #0002; border-radius: 15px; padding: 20px; min-width: 0 }
.editor label { color: var(--muted); font-size: 14px }
.editor div { display: flex; align-items: center; margin-top: 14px; font: clamp(12px, 2vw, 15px) var(--vp-font-family-mono); white-space: pre }
.editor input { min-width: 0; flex: 1; background: var(--vp-c-brand-soft); color: var(--accent); padding: 8px 3px; border-bottom: 1px solid var(--accent) }
#pair { border-top: 1px solid var(--line); padding-block: 64px }
.steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5%; margin-top: 42px }
h3 { margin-top: 20px; font-weight: 550; font-size: 24px; letter-spacing: -.04em }
button { padding: 8px 16px; border-radius: 7px }
button[aria-pressed=true] { background: var(--vp-c-brand-soft); color: var(--accent) }
pre { font-size: 13px; background: var(--vp-c-bg-alt); padding: 14px; border-radius: 8px; margin-block: 12px; overflow-x: auto }
@media(max-width: 880px) {
  .hero, .steps { grid-template-columns: minmax(0, 1fr); gap: 38px }
  .actions { font-size: 14px; gap: 14px }
  .hero h1 { font-size: clamp(38px, 9vw, 62px) }
}
</style>
