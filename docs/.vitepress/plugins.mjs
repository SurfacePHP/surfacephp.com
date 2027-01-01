import { readFileSync } from 'node:fs'
import { mobile, desktop, platforms } from './platforms.js'

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const groups = {
  Device: 'app-info background-tasks battery ble crash-reporting device force-update haptics in-app-review network nfc permissions sensors shortcuts',
  Media: 'admob audio-recorder camera document-scanner image-cropper media-pipeline media-player photos qr-generator qr-scanner screenshots speech subtitles text-to-speech wav',
  Interface: 'charts color data-grid editor emoji-picker form-validator fuzzy-search identicon input-mask live-activities localization math rich-editor signature-pad syntax-highlight terminal tree-view undo-redo widgets',
  Data: 'archive cache calendar clipboard contacts csv files icalendar json-lines json-merge-patch offline-sync path-provider pdf preferences printing sqlite text-diff unit-converter vcard',
  Location: 'geo geocoding geofencing location map-tiles native-maps',
  Security: 'biometrics passkeys secure-storage social-auth',
  Messaging: 'deep-links event-stream firebase multipart notifications push share share-target url-launcher websocket',
  Payments: 'in-app-purchases money stripe',
  Utilities: 'business-calendar cron debounce event-bus feature-flags rate-limiter retry-policy state-machine task-queue timezone'
}

// A target has at least one implementation. Device and provider limits are in the package notes.
const cross = [...mobile, ...desktop]
const exceptions = [
  [platforms, 'device network secure-storage'],
  [mobile, 'admob audio-recorder document-scanner geocoding geofencing image-cropper in-app-review live-activities nfc printing sensors'],
  [[...mobile, 'macOS'], 'firebase'],
  [[...mobile, 'Windows', 'macOS'], 'haptics permissions in-app-purchases widgets']
]
const support = Object.fromEntries(exceptions.flatMap(([list, slugs]) =>
  slugs.split(' ').map(slug => [slug, list])))

export function plugins() {
  const go = JSON.parse(read('apps/surface-go/composer.json')).repositories[0].options.versions
  const catalog = JSON.parse(read('plugins/catalog.json'))
  return Object.entries(catalog).map(([slug, entry]) => {
    const { title, description, source, version } = entry
    const category = Object.keys(groups).find(key => groups[key].split(' ').includes(slug))
    const name = `surfacephp/${slug}`
    const body = read(`plugins/${slug}/README.md`).replace(/^# .+\n+/, '').trim()
    if (!category || !title || !description || !version || !body || !['sdk', 'plugin', 'extra'].includes(source))
      throw new Error(`Check plugin metadata: ${slug}`)
    return { ...entry, name, slug, category, body, platforms: support[slug] || cross, go: name in go }
  }).sort((a, b) => a.title.localeCompare(b.title, 'en'))
}
