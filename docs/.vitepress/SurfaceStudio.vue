<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Download, Hammer, LayoutDashboard, Maximize2, Plug } from '@lucide/vue'
import InstallCommand from './InstallCommand.vue'

const repo = 'https://github.com/SurfacePHP/studio'
const version = '0.6.0-beta.1'
const releases = 'https://github.com/SurfacePHP/surface/releases'
const base = `${releases}/download/v${version}`
const upgrade = ref(false)
const screens = [
  { name: 'Overview', icon: LayoutDashboard, alt: 'Atlas project with a successful desktop build and project check', text: 'Open a project, run it locally and see how the last build went.' },
  { name: 'Builds', icon: Hammer, alt: 'Build settings for a Linux ZIP on this computer', text: 'Build local changes on your computer or a pushed branch on GitHub Actions.' },
  { name: 'MCP', icon: Plug, alt: 'MCP setup for Claude Code with checks and builds disabled', text: 'Let a coding agent inspect logs. Checks and builds require your permission.' }
]
const active = ref(screens[0])
</script>

<template>
  <main class="surface studio">
    <section class="hero" aria-labelledby="studio-title">
      <a class="release" :href="`${releases}/tag/v${version}`">Release notes · v{{ version }} <ArrowUpRight :size="15" /></a>
      <h1 id="studio-title">Surface <em>Studio</em></h1>
      <p>Run your PHP apps, build for desktop and mobile, and read the logs in one local dashboard.</p>
      <div class="actions">
        <a class="start" href="#install"><Download :size="18" /> Get Studio</a>
        <InstallCommand command="surface studio" label="Copy launch command" />
      </div>
      <div class="meta">Included in the SDK · Free and <a :href="repo">open source</a></div>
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
        <h2 id="install-title">Start Studio locally</h2>
        <p>Studio comes with the SDK beta for Linux x64, Windows x64 and Apple silicon. No account, Composer or Bun required.</p>
        <a :href="`${releases}/tag/v${version}`">Downloads and Linux packages <ArrowUpRight :size="16" /></a>
      </div>
      <div class="quickstart">
        <div class="methods" role="group" aria-label="Choose installation method">
          <button :aria-pressed="!upgrade" @click="upgrade = false">New install</button>
          <button :aria-pressed="upgrade" @click="upgrade = true">Upgrade from 0.5.0</button>
        </div>
        <InstallCommand :label="upgrade ? 'Copy upgrade command' : 'Copy install command'"
          :command="upgrade ? `SURFACE_RELEASE_INDEX=${base}/release-index.json surface upgrade ${version}` : `base=${base}\ncurl -fsSL &quot;$base/install.sh&quot; | SURFACE_RELEASE_BASE=&quot;$base&quot; bash`" />
        <p>Run in Bash or Git Bash on Windows. Open a new terminal and run <code>surface studio</code>. Your browser opens at <code>127.0.0.1:8731</code>.</p>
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
        <h3>Build for another OS</h3>
        <p>Need a Windows ZIP from Linux? Push your branch, choose Windows in Builds and let GitHub Actions run the job. GitHub’s usage limits apply.</p>
        <a :href="`${repo}#cross-platform-builds`">Set up GitHub Actions <ArrowUpRight :size="16" /></a>
      </article>
      <article>
        <Plug />
        <h3>Share a failing build</h3>
        <p>Copy a task report or connect Claude Code, Codex or another MCP client. Access starts read-only. Check logs for secrets before sharing.</p>
        <a :href="`${repo}#automation`">Connect an agent <ArrowUpRight :size="16" /></a>
      </article>
    </section>
  </main>
</template>

<style scoped>
.studio { overflow: clip }
.hero { text-align: center; padding: clamp(2.5rem, 4vw, 4rem) 0 2.5rem }
.release, .actions, .actions .start, .toolbar, .toolbar div, button, #install a, article a {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px
}
.release { font-size: 14px; font-weight: 550; color: var(--accent); margin-bottom: 18px }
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
.methods { display: flex; gap: 4px; margin-bottom: 14px }
.methods button[aria-pressed=true], .methods button:hover { color: var(--accent); background: var(--vp-c-brand-soft) }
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
  .methods button { padding-inline: 10px }
  figure img { border-radius: 0 0 11px 11px }
}
</style>
