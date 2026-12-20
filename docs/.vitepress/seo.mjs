import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'

export const descriptions = {
  catalog: 'Browse SurfacePHP plugins by category and operating system. Compare Android, iOS, Linux, macOS, Windows and tvOS support and find Composer install commands.',
  plugins: 'Create a SurfacePHP plugin, expose a PHP API, register native implementations and test your package before submitting it to the catalog.',
  'plugin-platforms': 'Compare native SurfacePHP plugin support across six operating systems. Check hardware requirements, provider dependencies and platform limitations.',
  'guide/build': 'Package PHP apps for desktop and Android. Choose a Linux distribution format, prepare application metadata and test a portable build.',
  'guide/cli': 'Look up SurfacePHP CLI commands to create, run, test and package PHP apps, open Studio and upgrade your SDK.',
  'guide/forms': 'Build a native PHP form with text inputs, validation messages and a submit button that responds to changes.',
  'guide/install': 'Install the SurfacePHP SDK on Linux, Windows or macOS. Verify the active CLI, open Studio, upgrade the SDK or roll back a release.',
  'guide/layout': 'Arrange native PHP components with rows and columns, control spacing and apply styles to a desktop or mobile interface.',
  'guide/lists': 'Render dynamic lists in SurfacePHP and use stable component IDs to keep actions attached to the right item.',
  'guide/navigation': 'Switch between native screens in PHP and handle navigation state and back actions in a SurfacePHP app.',
  'guide/plugins': 'Install a native plugin with Composer, check platform support and include the package in a SurfacePHP application.',
  'guide/project': 'Explore a native SurfacePHP project, from the app.php entry point to Composer dependencies and SDK files.',
  'guide/screens': 'Adapt a SurfacePHP layout to different window sizes and mobile screens using responsive PHP components.',
  'guide/signals': 'Keep state across renders with SurfacePHP signals. Connect a slider to a progress indicator and handle native events in PHP.',
  'guide/storage': 'Save preferences locally in a SurfacePHP app and restore them when the user opens the app again.',
  'guide/testing': 'Run a PHP app without a window, inspect UI snapshots and test button clicks and state changes with SurfacePHP.',
  'guide/troubleshooting': 'Diagnose SurfacePHP installation, Studio, Composer, live reload and native component issues with practical checks.',
  'guide/web': 'Run an existing Laravel, Symfony or PHP website in a system WebView with SurfacePHP Web Mode.',
  'wiki/Getting-Started': 'Create your first native PHP desktop app. Run the counter, add a reset button and verify the result with the SurfacePHP CLI.',
  'wiki/Development': 'Set up a SurfacePHP source checkout, build the SDK and run platform checks before contributing changes.',
  'wiki/Surface-Go': 'Pair Surface Go over USB or Wi-Fi, test PHP live reload and troubleshoot connections on Android and the iOS Simulator.',
  'wiki/Native-API': 'Understand the SurfacePHP native API, component trees, event handling and platform services for PHP applications.',
  'wiki/Hybrid': 'Combine native SurfacePHP components and web content in a hybrid PHP application.',
  'wiki/Roadmap': 'Follow SurfacePHP milestones, shipped SDK features and planned work across desktop, mobile and native plugins.'
}

const captions = {
  index: 'Desktop and mobile apps in PHP',
  go: 'Live PHP previews on mobile',
  studio: 'Run projects and manage builds',
  'dev-client': 'Your native plugins on Android and iOS',
  catalog: 'Find plugins for your platform',
  stats: 'Downloads and project activity'
}
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const paths = readFileSync(new URL('../../resources/branding/mark.svg', import.meta.url), 'utf8').match(/<path[^>]+>/g).join('')
const mint = '#71e5ae'

function artwork(slug) {
  const mark = `<g fill="${mint}" transform="translate(802 195) scale(2)">${paths}</g>`
  if (slug === 'go' || slug === 'dev-client') {
    const dev = slug === 'dev-client'
    return `<g transform="translate(785 81) rotate(8 138 234)">
      <rect width="276" height="468" rx="46" fill="#151918" stroke="#51615b" stroke-width="7"/>
      <rect x="99" y="17" width="78" height="10" rx="5" fill="#46504d"/>
      <rect x="73" y="114" width="130" height="130" rx="32" fill="${dev ? mint : '#233b32'}"/>
      <g transform="translate(93 134) scale(.75)" fill="${dev ? '#121917' : mint}">${paths}</g>
      <text x="138" y="306" text-anchor="middle" fill="white" font-size="33" font-weight="bold">${dev ? 'Dev Client' : 'Surface Go'}</text>
      <rect x="48" y="350" width="180" height="43" rx="12" fill="${mint}"/>
      <text x="138" y="379" text-anchor="middle" fill="#102820" font-weight="bold" font-size="21">${dev ? 'Connect' : 'Scan QR code'}</text>
    </g>`
  }
  if (slug === 'studio') {
    return `<g transform="translate(726 164)">
      <rect width="415" height="292" rx="22" fill="#191d1c" stroke="#43544d" stroke-width="3"/>
      <g transform="translate(22 24) scale(.25)" fill="${mint}">${paths}</g>
      <path d="M80 0V292M0 74H415" stroke="#43544d" stroke-width="2"/>
      <g stroke="#64786f" stroke-width="9" stroke-linecap="round"><path d="M24 112h30M24 150h30M24 188h30M122 39h111M121 202h138M121 244h105"/></g>
      <text x="118" y="150" font-size="34" font-weight="bold" fill="${mint}">$ surface studio</text>
      <circle cx="361" cy="202" r="9" fill="${mint}"/><circle cx="361" cy="244" r="9" fill="${mint}"/>
    </g>`
  }
  return mark
}

export function renderCard(outDir, slug, page) {
  const plugin = slug.startsWith('plugins/')
  const group = plugin ? 'Plugins' : slug.startsWith('reference/') ? 'API reference' : slug.includes('/') ? 'Docs' : ''
  const title = slug === 'index' ? 'SurfacePHP' : page.title
  const subtitle = captions[slug] || (plugin ? page.params.name : `surfacephp.com/${slug}`)
  const lines = []
  for (const word of title.split(' ')) {
    if (!lines.length || lines.at(-1).length + word.length > 16) lines.push(word)
    else lines[lines.length - 1] += ` ${word}`
  }
  const size = Math.min(92, 1000 / Math.max(...lines.map(line => line.length)), 225 / lines.length)
  const wave = Array.from({ length: 28 }, (_, i) =>
    `<path d="M0 ${580 + 5*i} C400 ${650 - i*8} 730 ${275 + 15*i} 1200 ${510 - 6*i}" stroke="${mint}" opacity="${.28 - i*.008}" fill="none"/>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Liberation Sans, DejaVu Sans, Arial, sans-serif">
    <rect width="1200" height="630" fill="#111514"/>
    ${wave}
    <g fill="${mint}" transform="translate(70 64) scale(.41)">${paths}</g>
    <text x="136" y="100" fill="#ffffff" font-weight="bold" font-size="33">SurfacePHP${group ? `  /  ${group}` : ''}</text>
    ${lines.map((line, i) => `<text x="65" y="${340 + (i - (lines.length-1)/2)*size*1.08}" fill="#fafafa" font-size="${size}" letter-spacing="-2" font-weight="bold">${escape(line)}</text>`).join('')}
    <text x="70" y="536" fill="${mint}" font-size="30">${escape(subtitle)}</text>
    ${artwork(slug)}
  </svg>`
  const dir = join(outDir, 'og')
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, cardName(slug)), new Resvg(svg).render().asPng())
}

export const cardName = slug => `${slug.replaceAll('/', '-')}.png`
