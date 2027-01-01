<script setup>
import { ref } from 'vue'
import { Heart, ArrowUpRight } from '@lucide/vue'
import InstallCommand from './InstallCommand.vue'
import Explore from './Explore.vue'
import Sponsors from './Sponsors.vue'
import { data as stats } from './stats.data.js'

const { contributors } = stats

const repo = 'https://github.com/SurfacePHP/surface'
const tasks = ['Sketch the interface', 'Connect the API', 'Test on Android', 'Publish release']
const done = ref(tasks.slice(0, 2))
</script>

<template>
  <div class="surface">
    <main>
      <section class="intro">
        <div>
          <div class="release"><a href="/wiki/Roadmap">1.0.0 Stable ↗</a> · <a href="/catalog">100 plugins →</a></div>
          <h1>Take PHP<br>beyond the<br><em>browser.</em></h1>
          <p>Build desktop and mobile apps with native PHP components, or package your existing Laravel or Symfony project.</p>
          <a class="start" href="/wiki/Getting-Started">Get started　→</a>
          <a class="source" href="/guide/install#choose-a-build">Get SDK + Studio ↓</a>
          <div class="install-options">
            <InstallCommand method="curl" command="curl -fsSL https://surfacephp.com/install | sh" />
            <a href="/guide/plugins">Using plugins? Set up the full kit →</a>
          </div>
        </div>
        <figure aria-label="Interactive task list on desktop and mobile">
          <div class="stage">
            <div v-for="device in ['desktop', 'phone']" :key="device" :class="device">
              <div class="chrome"><b></b>Tasks</div>
              <div class="workspace">
                <div class="project">Release plan</div>
                <div class="progress"><span :style="{width: `${done.length / tasks.length * 100}%`}"></span></div>
                <output>{{ done.length }} of {{ tasks.length }} complete</output>
                <label v-for="task in tasks" :key="task">
                  <input v-model="done" type="checkbox" :value="task">
                  <span>{{ task }}</span>
                </label>
              </div>
            </div>
          </div>
        </figure>
      </section>
      <Explore />
      <section class="community">
        <div>
          <h2>Contributors</h2>
          <div class="people">
            <a v-for="login in contributors" :key="login" :href="`https://github.com/${login}`" :title="login">
              <img :src="`https://github.com/${login}.png?size=96`" :alt="login" width="44" height="44" loading="lazy">
              <span v-if="contributors.length <= 3">@{{ login }}</span>
            </a>
          </div>
          <a class="join" :href="repo + '/issues'">Contribute on GitHub <ArrowUpRight :size="18" /></a>
        </div>
        <div>
          <h2>Sponsors</h2>
          <Sponsors class="funding" />
          <a class="join" href="https://opencollective.com/surfacephp/donate"><Heart :size="17" /> Become a sponsor</a>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.community a, .people { display: flex; align-items: center; gap: 10px }
.install-options { width: fit-content; margin-top: 22px; color: var(--muted); font-size: 14px }
.release { color: var(--accent); font-size: 15px; font-weight: 600; margin-bottom: 18px }
.install-options > a { display: inline-block; margin-top: 10px }
.release a:hover, .install-options a:hover { text-decoration: underline }
@media(max-width: 420px) { .surface .source { display: block; margin: 16px 0 0 } }
.community { display: grid; grid-template-columns: repeat(2, 1fr); gap: 40px; padding-block: 64px; border-top: 1px solid var(--line) }
.community > div { display: flex; flex-direction: column; align-items: start; gap: 22px }
.community > div + div { border-left: 1px solid var(--line); padding-left: 10% }
.community h2 { font-size: clamp(30px, 3vw, 38px) }
.people { flex-wrap: wrap }
.people img { border-radius: 50% }
.funding { font-size: 26px; letter-spacing: -.05em; font-weight: 600 }
.join { margin-top: auto; border-radius: 8px; padding: 10px 16px; font-size: 15px; background: var(--vp-c-brand-soft); color: var(--accent) }
.join:hover { background: var(--accent); color: var(--paper) }
@media(max-width: 650px) {
  .community { grid-template-columns: 1fr }
  .community > div + div { padding: 40px 0 0; border-left: none; border-top: 1px solid var(--line) }
}
</style>
