<script setup>
import { computed, onMounted, ref } from 'vue'
import { ArrowUpRight, Download, Hammer, LayoutDashboard, Maximize2, Plug } from '@lucide/vue'
import InstallCommand from './InstallCommand.vue'
import ProductTitle from './ProductTitle.vue'
import { data as snapshot } from './studio.data.js'

const repo = 'https://github.com/SurfacePHP/studio/tree/v1.0.0'
const release = ref(snapshot || { tag: 'v1.0.0', files: ['SHA256SUMS'] })
const releases = 'https://github.com/SurfacePHP/surface/releases'
const notes = computed(() => release.value ? `${releases}/tag/${release.value.tag}` : releases)
const base = computed(() => `${releases}/download/${release.value?.tag}`)
const linuxPackages = computed(() => {
  const files = release.value?.files || []
  const packages = []
  const install = 'Run in Downloads to install the SDK and start Studio.'
  function add(label, pattern, instructions, command) {
    const file = files.find(name => pattern.test(name))
    if (file) packages.push([label, file, instructions, command(file)])
  }
  add('AppImage', /-x86_64\.AppImage$/, 'Open a terminal in Downloads. Make the file executable and launch Studio.', file => `chmod +x ${file}\n./${file}`)
  add('DEB · Debian / Ubuntu', /-x86_64\.deb$/, install, file => `sudo apt install ./${file}\nsurface studio`)
  add('RPM · Fedora', /-x86_64\.rpm$/, install, file => `sudo dnf install ./${file}\nsurface studio`)
  add('Arch Linux', /-x86_64\.pkg\.tar\.zst$/, install, file => `sudo pacman -U ./${file}\nsurface studio`)
  add('Flatpak', /-x86_64\.flatpak$/, 'Run in Downloads. Keep projects in ~/SurfaceProjects so Studio can access them.', file => `flatpak install --user ./${file}\nflatpak run dev.surfacephp.Studio studio`)
  return packages
})
const platforms = computed(() => ({
  Linux: [
    ...linuxPackages.value,
    ['ZIP', 'surface-sdk-linux-x64.zip', 'Extract the archive and open a terminal in the folder containing surface.', './surface studio']
  ],
  Windows: [['ZIP', 'surface-sdk-windows-x64.zip', 'Extract the ZIP. Open PowerShell in the folder containing surface.cmd.', '.\\surface.cmd studio']],
  macOS: [['ZIP', 'surface-sdk-macos-arm64.zip', 'Extract the ZIP. Open Terminal in the folder containing surface.', './surface studio']]
}))
const os = ref('')
const format = ref(0)
const selected = computed(() => release.value && platforms.value[os.value]?.[os.value === 'Linux' ? format.value : 0])
onMounted(async () => {
  if (import.meta.env.DEV) return
  try {
    const response = await fetch('/api/studio', { signal: AbortSignal.timeout(10000) })
    if (!response.ok) return
    const update = await response.json()
    const label = platforms.value.Linux[format.value][0]
    release.value = update
    format.value = Math.max(0, platforms.value.Linux.findIndex(item => item[0] === label))
  } catch {
    // Keep the release embedded at build time when offline.
  }
})
onMounted(() => {
  const { userAgentData, userAgent, platform, maxTouchPoints } = navigator
  const system = userAgentData?.platform || platform || userAgent
  if (userAgentData?.mobile || /Android|iPhone|iPad|iPod|CrOS/i.test(userAgent)) return
  if (/^Win|Windows/i.test(system)) os.value = 'Windows'
  else if (/Mac/i.test(system) && maxTouchPoints < 2) os.value = 'macOS'
  else if (/Linux/i.test(system) && !/arm|aarch64/i.test(platform)) os.value = 'Linux'
})
const screens = [
  { name: 'Overview', icon: LayoutDashboard, alt: 'Atlas project with a successful desktop build and project check', text: 'Open a project, run it locally and see how the last build went.' },
  { name: 'Builds', icon: Hammer, alt: 'Build settings for a Linux ZIP on this computer', text: 'Choose the package format and build on your computer.' },
  { name: 'MCP', icon: Plug, alt: 'MCP setup for Claude Code with checks and builds disabled', text: 'Let a coding agent inspect logs. Checks and builds require your permission.' }
]
const active = ref(screens[0])
</script>

<template>
  <main class="surface studio">
    <section class="hero" aria-labelledby="studio-title">
      <ProductTitle name="Studio" />
      <h1 id="studio-title">Your local <em>dashboard.</em></h1>
      <p>Run your PHP apps, build for desktop and mobile, and read the logs in one local dashboard.</p>
      <div class="actions">
        <a class="start" href="#install"><Download :size="18" /> {{ os ? `Get Studio for ${os}` : 'Get Studio' }}</a>
        <InstallCommand command="surface studio" label="Copy launch command" />
      </div>
      <div class="meta">Studio 1.0.0 · Included in the SDK · <a :href="repo">Open source</a> · <a href="https://github.com/SurfacePHP/studio/releases/tag/v1.0.0">Release notes ↗︎</a></div>
    </section>

    <div class="gallery">
      <svg class="wave" viewBox="0 0 1500 440" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
        <path v-for="i in 40" :key="i" :opacity=".36 - i * .007"
          :d="`M-10 ${54+i*7} C160 ${36+i*9} 180 ${395-i*6} 430 260 S950 25 1160 190 S1380 ${365-i*8} 1510 ${90+i*7}`" />
      </svg>
      <figure>
        <div class="toolbar">
          <div role="group" aria-label="Studio screenshots">
            <button v-for="screen in screens" :key="screen.name" :aria-pressed="screen.name === active.name"
              @click="active = screen"><component :is="screen.icon" :size="16" />{{ screen.name }}</button>
          </div>
          <a :href="`/studio/${active.name}.webp`" aria-label="Open full size screenshot" target="_blank" rel="noopener"><Maximize2 :size="17" /></a>
        </div>
        <img :src="`/studio/${active.name}.webp`" :alt="active.alt" width="1785" height="1080" fetchpriority="high">
        <figcaption aria-live="polite">{{ active.text }}</figcaption>
      </figure>
    </div>

    <section id="install" aria-labelledby="install-title">
      <div>
        <h2 id="install-title">Get Surface Studio</h2>
        <p>Each download includes Studio, the SurfacePHP SDK and PHP. For plugin management, <a href="/guide/install#choose-a-build">download the full kit with 84 plugins →</a></p>
        <div class="release-links">
          <a href="/wiki/Surface-Studio">Studio guide →</a>
          <a :href="notes">All downloads <ArrowUpRight :size="16" /></a>
          <a v-if="release?.files.includes('SHA256SUMS')" :href="`${base}/SHA256SUMS`">SHA-256 <Download :size="15" /></a>
        </div>
      </div>
      <div class="quickstart">
        <fieldset class="methods">
          <legend class="sr-only">Operating system</legend>
          <template v-for="name in Object.keys(platforms)" :key="name">
            <input :id="`platform-${name}`" v-model="os" type="radio" name="platform" :value="name" class="sr-only">
            <label :for="`platform-${name}`">{{ name }} <small>{{ name === 'macOS' ? 'Apple silicon' : 'x64' }}</small></label>
          </template>
        </fieldset>
        <div v-if="selected" class="downloads">
          <template v-if="os === 'Linux'">
            <label class="sr-only" for="linux-package">Linux package</label>
            <select id="linux-package" v-model="format">
              <option v-for="(item, index) in platforms.Linux" :key="item[1]" :value="index">{{ item[0] }}</option>
            </select>
          </template>
          <a class="start" :href="`${base}/${selected[1]}`"><Download :size="18" /> Download {{ os === 'Linux' ? selected[0].split(' · ')[0] : `${os} ZIP` }}</a>
        </div>
        <div v-if="selected" aria-live="polite">
          <p>{{ selected[2] }} <a v-if="os === 'Windows'" href="https://aka.ms/vs/17/release/vc_redist.x64.exe">Requires Visual C++ x64.</a></p>
          <InstallCommand :key="selected[1]" :label="`Copy ${os} command`" :command="selected[3]" />
        </div>
        <p v-else-if="release">Select a desktop platform to see downloads and launch instructions.</p>
        <p v-else><a :href="releases">View available downloads on GitHub</a></p>
      </div>
    </section>

    <section class="workflow" aria-label="Studio guides">
      <article>
        <LayoutDashboard />
        <h3>Run a project</h3>
        <p>Choose a folder or start with the counter app. Click Run locally, edit the PHP and save to see the app reload.</p>
        <a href="/go">Preview on Android with Surface Go →</a>
      </article>
      <article>
        <Hammer />
        <h3>Build locally</h3>
        <p>Choose This computer in Builds. Remote builds require a signed checksum manifest unavailable for 1.0.0.</p>
        <a href="/wiki/Surface-Studio#build-a-desktop-zip">Export a desktop ZIP →</a>
      </article>
      <article>
        <Plug />
        <h3>Share a failing build</h3>
        <p>Copy a task report or connect Claude Code, Codex or another MCP client. Access starts read-only. Check logs for secrets before sharing.</p>
        <a href="/wiki/Surface-Studio#connect-a-coding-agent">Connect an agent →</a>
      </article>
    </section>
  </main>
</template>

<style scoped>
.studio { overflow: clip }
.hero { text-align: center; padding: clamp(2.5rem, 4vw, 4rem) 0 2.5rem }
.actions, .actions .start, .toolbar, .toolbar div, button, #install a, article a {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px
}
.hero h1 { font-size: clamp(3rem, 1.4rem + 7dvw, 7.5rem); margin-bottom: 20px; word-spacing: .06em }
p, figcaption, .meta { color: var(--muted); line-height: 1.58; text-wrap: pretty }
.hero p { max-width: 48ch; margin: auto; font-size: clamp(1.05rem, .85rem + .65dvw, 1.35rem); text-wrap: balance }
.actions { gap: 12px; margin: 28px 0 14px; flex-wrap: wrap }
.actions .start { min-height: 50px; border-radius: 9px; padding: 0 22px }
.actions :deep(.install) { min-height: 50px; gap: 20px }
.actions :deep(code)::before { content: '$ '; color: var(--accent) }
.meta, figcaption { font-size: .9rem }
.meta a, .studio a:not(.start):hover { text-decoration: underline; text-underline-offset: 3px }
.gallery { position: relative; padding-bottom: clamp(42px, 6vw, 88px) }
.wave { position: absolute; width: 100vw; height: 64%; left: 50%; transform: translateX(-50%); top: -15%; color: var(--accent); pointer-events: none }
.studio figure { position: relative; margin: auto; width: min(100%, 1020px) }
.toolbar { position: relative; display: flex; padding: 10px; background: #232323; color: #ccc; border-radius: 18px 18px 0 0; border-bottom: 1px solid #383838 }
.toolbar a { position: absolute; right: 12px; padding: 10px }
button { padding: 7px 14px; font-size: .9rem; font-weight: 500; line-height: 1.5; border-radius: 7px }
.toolbar button[aria-pressed=true] { background: #32433b; color: #82efbd }
.toolbar button:hover, .toolbar a:hover { color: white }
figure img { display: block; width: 100%; height: auto; border-radius: 0 0 18px 18px; box-shadow: 0 24px 62px #00180c24 }
figcaption { text-align: center; margin-top: 22px }
#install, .workflow { display: grid; border-top: 1px solid var(--line); padding-block: clamp(44px, 6vw, 82px); gap: 6% }
#install { grid-template-columns: 4fr 5fr }
#install p, article p { margin: 14px 0 18px; max-width: 54ch }
#install a, article a, article > svg { color: var(--accent); font-weight: 550 }
.release-links { display: flex; gap: 22px; flex-wrap: wrap }
.methods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; margin: 0 0 16px; border: 1px solid var(--line); border-radius: 12px; background: var(--vp-c-bg-alt); min-width: 0 }
.methods label { text-align: center; padding: 9px 0; cursor: pointer; font-weight: 550; border-radius: 9px; border: 1px solid transparent }
.methods small { display: block; font-size: .8rem; line-height: 1.4; font-weight: 400 }
.methods input:checked + label { color: var(--accent); background: var(--paper); border-color: var(--accent) }
.methods input:focus-visible + label { outline: 2px solid var(--ink); outline-offset: 1px }
.methods label:hover { color: var(--accent) }
.downloads { display: flex; gap: 12px; flex-wrap: wrap }
.downloads select { appearance: auto; background: var(--paper); border: 1px solid var(--line); border-radius: 8px; padding: 0 12px; cursor: pointer; font-size: 1rem; color: var(--ink); min-height: 48px; flex: 1 }
#install .downloads a { color: var(--paper); flex: 1; min-height: 48px; white-space: nowrap; padding: 10px 16px }
#install .downloads a:hover { color: #10261f }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%) }
.quickstart { min-width: 0 }
.quickstart :deep(code) { font-size: .9rem; padding-block: 14px; white-space: pre-wrap }
.workflow { grid-template-columns: repeat(3, 1fr) }
h3 { font-size: 1.4rem; font-weight: 550; letter-spacing: -.045em; margin-top: 18px }
@media(max-width: 800px) {
  #install, .workflow { grid-template-columns: 1fr; gap: 32px }
  .hero { padding-bottom: 32px }
  .wave { height: 80% }
}
@media(max-width: 520px) {
  .toolbar { justify-content: start; padding: 6px; border-radius: 11px 11px 0 0 }
  .toolbar div { gap: 2px }
  .toolbar a { right: 2px }
  .toolbar button { font-size: .8rem; padding: 10px 8px }
  .toolbar button svg { display: none }
  .actions { gap: 8px; font-size: .9rem }
  .actions .start { padding-inline: 12px }
  .actions :deep(.install) { gap: 0; padding-left: 10px }
  .actions :deep(button) { padding: 12px }
  .downloads { flex-direction: column }
  figure img { border-radius: 0 0 11px 11px }
}
</style>
