<script setup>
import { ref } from 'vue'
import { Download, ScanQrCode, ChevronRight, Smartphone, Blocks, RefreshCw } from '@lucide/vue'
import { data as downloads } from './dev-client.data.js'
import ProductTitle from './ProductTitle.vue'
import mark from '../../resources/branding/mark.svg'
import InstallCommand from './InstallCommand.vue'

const repo = 'https://github.com/SurfacePHP/dev-client'
const screen = ref('Home')
</script>

<template>
  <main class="surface client">
    <section class="hero">
      <div>
        <ProductTitle name="Dev Client" />
        <h1>Scan to pair.<br><em>Save to reload.</em></h1>
        <p>Preview your PHP app on Android or in the iOS Simulator. Connect to your local server and see changes as you save.</p>
        <div class="actions">
          <a class="start" :href="downloads.android"><Download :size="18" /> Android APK</a>
          <a class="simulator" href="/wiki/Dev-Client#ios-simulator-quick-start">Build for iOS →</a>
        </div>
        <small>1.0.0 · Development-signed APK for Android 13+ · iOS 17+ Simulator via Xcode</small>
        <small><a href="#pair">Pair your device →</a> · <a :href="`${repo}/releases/tag/v1.0.0`">Release and checksum ↗︎</a></small>
      </div>
      <div class="stage-demo">
        <div class="handset" role="group" aria-label="Interactive Dev Client example">
          <div class="bar"><img :src="mark" alt="">Dev Client
            <button v-if="screen !== 'Home'" @click="screen = 'Home'">Home</button>
          </div>
          <div class="display" aria-live="polite">
            <strong>{{ screen === 'Home' ? 'Surface Dev Client' : screen }}</strong>
            <template v-if="screen === 'Home'">
              <div class="connect">
                Run in your project folder
                <code>$ surface dev .</code>
                <button class="scan" @click="screen = 'Scan QR code'"><ScanQrCode :size="19" /> Scan QR code</button>
                <button @click="screen = 'Enter server manually'">Enter server manually</button>
              </div>
              <button @click="screen = 'Native plugins'">Native plugins · 3 <ChevronRight :size="16" /></button>
              <button class="outline" @click="screen = 'Wi-Fi and USB setup'">Wi-Fi and USB setup</button>
            </template>
            <template v-else-if="screen === 'Native plugins'">
              <a href="/plugins/device">device ↗︎</a>
              <a href="/plugins/force-update">force_update ↗︎</a>
              <a href="/plugins/qr-scanner">qr_scanner ↗︎</a>
            </template>
            <template v-else>
              <span v-if="screen === 'Scan QR code'">Point your phone at the QR code in the terminal. Check the server address before connecting.</span>
              <span v-else-if="screen === 'Enter server manually'">Enter the URL and current token from your terminal in the app. For Android USB or the iOS simulator, use:</span>
              <span v-else>On trusted Wi-Fi, use your computer’s private IP. For Android over USB, run:</span>
              <code v-if="screen !== 'Scan QR code'">{{ screen === 'Enter server manually' ? 'http://127.0.0.1:8765' : 'adb reverse tcp:8765 tcp:8765' }}</code>
              <a href="/wiki/Dev-Client#pair-your-device">Pairing guide →</a>
            </template>
          </div>
        </div>
      </div>
    </section>

    <section id="pair" class="compare">
      <div>
        <h2>Pair your device</h2>
        <p>Run this in your project on the computer.</p>
        <InstallCommand command="surface dev ." label="Copy preview command" />
        <p>If your SDK only lists <code>surface go</code>, use <code>surface go .</code> instead.</p>
      </div>
      <div><ScanQrCode /><h3>Connect to your server</h3><p>On Android, scan the terminal QR code. In the iOS Simulator, enter 127.0.0.1:8765 and the token manually. Check the address and tap Connect.</p><a href="/wiki/Dev-Client#ios-simulator-quick-start">Simulator setup →</a></div>
      <div><RefreshCw /><h3>Edit and reload</h3><p>Change a label in app.php and save. Your phone renders the new view. Tap Home to disconnect and clear the token.</p><a href="/wiki/Dev-Client">Dev Client guide →</a></div>
    </section>
    <section class="compare">
      <h2>Surface Go or Dev Client?</h2>
      <div><Blocks /><h3>Surface Go</h3><p>Start with a ready-made app. Choose Go when the plugins you need are already included.</p><a href="/go">Get Surface Go →</a></div>
      <div><Smartphone /><h3>Dev Client</h3><p>The APK includes Device, Force Update and QR Scanner. Build your own client to change native plugins, permissions or app IDs.</p><a href="/wiki/Dev-Client#requirements">Custom client guide →</a></div>
    </section>

  </main>
</template>

<style scoped>
section { display: grid; align-items: center; gap: 5vw; padding-block: clamp(42px, 5vw, 78px) }
.hero { grid-template-columns: 1fr 1fr }
.actions, .actions a, .bar, button, h3 { display: flex; align-items: center; gap: 8px }
.compare svg, .client a:not(.start) { color: var(--accent) }
.client a:not(.start):hover { text-decoration: underline; text-underline-offset: 4px }
.hero h1 { font-size: clamp(46px, 5.65vw, 82px); line-height: 1.06 }
p { color: var(--muted); line-height: 1.6; margin: 15px 0 22px; max-width: 48ch }
.hero p { font-size: clamp(17px, 1.45vw, 21px); margin-bottom: 32px }
.actions { flex-wrap: wrap; gap: 12px; font-weight: 550 }
.actions .simulator { border: 1px solid var(--accent); border-radius: 7px; padding: 13px 20px }
.hero small { display: block; margin-top: 12px }
.hero > div { min-width: 0 }
.stage-demo { display: grid; justify-items: center }
.handset { width: min(100%, 316px); background: #181818; color: #fafafa; border: 5px solid #393939; box-shadow: 0 16px 36px #0002; border-radius: 36px; font-size: 14px; min-height: 494px }
.bar { height: 72px; padding: 12px 18px 6px; border-bottom: 1px solid #303030; font-weight: 600; font-size: 18px }
.bar img { width: 32px; background: #64f5c1; padding: 5px; border-radius: 9px }
.display, .connect { display: flex; flex-direction: column; gap: 12px; padding: 18px }
.display strong { font-size: 21px; font-weight: 600 }
.connect { background: #232323; border-radius: 16px; color: #d4d4d4; padding: 14px; gap: 10px }
.handset code, .display a[href] { color: #78efc4; font-family: var(--vp-font-family-mono); overflow-wrap: anywhere }
.connect code { font-size: 18px; margin-bottom: 8px }
button { min-height: 44px; padding: 8px 14px; justify-content: center; font-weight: 550; border-radius: 10px }
.handset button { background: #333; color: white }
.bar button { font-size: 13px; margin-left: auto }
.handset .scan { background: #64f5c1; color: #10232a }
.handset .outline { border: 1px solid #444; background: transparent }
.handset button:hover { filter: brightness(1.25) }
.compare { border-top: 1px solid var(--line); align-items: start }
.compare { grid-template-columns: repeat(3, 1fr) }
.compare h3 { margin-top: 18px }
h3 { font-size: 20px; font-weight: 550; letter-spacing: -.04em }
@media (max-width: 850px) {
  .hero, .compare { grid-template-columns: minmax(0, 1fr); gap: 28px }
  .hero h1 { font-size: clamp(42px, 11vw, 75px) }
  .display, .connect { padding: 12px }
}
@media (max-width: 480px) {
  .actions { display: grid; gap: 10px }
  .actions a { justify-content: center }
}
</style>
