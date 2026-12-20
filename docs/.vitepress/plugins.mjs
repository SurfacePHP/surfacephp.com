import { readFileSync } from 'node:fs'
import { mobile, desktop, platforms } from './platforms.js'

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const groups = {
  'Device': 'background-tasks ble device force-update haptics network nfc permissions shortcuts',
  'Media': 'admob camera photos qr-scanner screenshots speech text-to-speech',
  'Interface': 'charts editor emoji-picker math rich-editor syntax-highlight terminal',
  'Data': 'calendar clipboard contacts files location native-maps',
  'Security': 'biometrics secure-storage',
  'Messaging': 'notifications push share'
}

const cross = [...mobile, ...desktop]
const targets = [
  [platforms, 'device network secure-storage'],
  [cross, 'clipboard files notifications charts editor emoji-picker math rich-editor syntax-highlight terminal'],
  [[...mobile, 'macOS'], 'biometrics permissions share'],
  [[...mobile, 'Windows', 'macOS'], 'haptics'],
  [[...mobile, 'Windows'], 'location'],
  [mobile, 'admob background-tasks ble calendar camera contacts force-update native-maps nfc photos push qr-scanner screenshots shortcuts speech text-to-speech']
]
const support = Object.fromEntries(targets.flatMap(([list, slugs]) =>
  slugs.split(' ').map(slug => [slug, list])))

// Keep unreleased packages separate from the public Composer index.
const upcoming = [
  ['crash-reporting', 'Crash Reporting', 'Device', mobile, 'Report native crashes and handled PHP exceptions to Sentry with user consent.'],
  ['deep-links', 'Deep Links', 'Messaging', cross, 'Receive app links and validate OAuth callbacks. Desktop apps need a registered URL scheme.'],
  ['document-scanner', 'Document Scanner', 'Media', mobile, 'Scan documents and extract text using ML Kit or VisionKit.'],
  ['firebase', 'Firebase', 'Messaging', mobile, 'Receive push messages through Firebase Cloud Messaging.'],
  ['geofencing', 'Geofencing', 'Device', mobile, 'Receive events when a device enters or leaves a region.'],
  ['in-app-purchases', 'In-App Purchases', 'Payments', mobile, 'Offer purchases with Google Play Billing and StoreKit.'],
  ['live-activities', 'Live Activities', 'Interface', mobile, 'Show progress with ActivityKit on iOS or an ongoing notification on Android.'],
  ['media-pipeline', 'Media Pipeline', 'Media', mobile, 'Resize photos and prepare video files for upload.'],
  ['media-player', 'Media Player', 'Media', cross, 'Stream audio and video with Media3, AVPlayer or desktop libmpv.'],
  ['offline-sync', 'Offline Sync', 'Data', cross, 'Queue local changes for synchronization. Your app controls scheduling and transport.'],
  ['passkeys', 'Passkeys', 'Security', mobile, 'Register passkeys and sign in with Android Credential Manager or Apple AuthenticationServices.'],
  ['share-target', 'Share Target', 'Messaging', mobile, 'Receive shared text and attachments through the Android Sharesheet or an iOS Share Extension.'],
  ['social-auth', 'Social Auth', 'Security', mobile, 'Sign in with Google on Android or Apple on iOS.'],
  ['sqlite', 'SQLite', 'Data', cross, 'Store document collections locally using SQLite transactions.'],
  ['stripe', 'Stripe', 'Payments', mobile, 'Accept payments through Stripe PaymentSheet, Google Pay and Apple Pay.'],
  ['widgets', 'Widgets', 'Interface', [...mobile, 'Windows'], 'Update home screen widgets on Android and iOS. Windows support is limited to Windows 10 Live Tiles.']
]

export function plugins() {
  const { repositories } = JSON.parse(read('apps/surface-go/composer.json'))
  // Published packages that require a custom app build are not bundled in Surface Go.
  const standalone = { 'surfacephp/admob': '0.2.0' }
  const published = Object.entries({ ...standalone, ...repositories[0].options.versions }).map(([name, version]) => {
    const slug = name.split('/')[1]
    const source = read(`plugins/${slug}/README.md`)
    const title = source.match(/alt="SurfacePHP (.*?)"/)?.[1]
    const description = source.match(/<strong>(.*?)<\/strong>/)?.[1]
    const category = Object.keys(groups).find(key => groups[key].split(' ').includes(slug)) || 'Other'
    const api = source.match(/href="(src\/[^"]+)"/)?.[1]
    const body = source.split(/^## Sponsors\b/m)[0].match(/^## Installation\b[\s\S]*/m)?.[0]
    if (!title || !description || !api || !body || !support[slug]) throw new Error(`Check metadata for ${slug}`)
    return {
      slug, title, description, category, name, version, api, platforms: support[slug],
      body: body.replaceAll('https://github.com/SurfacePHP/surface/blob/main/docs/plugin-platforms.md', '/plugin-platforms')
    }
  })
  const previews = upcoming.filter(([slug]) => !published.some(item => item.slug === slug))
    .map(([slug, title, category, platforms, description]) => ({
      slug, title, category, platforms, description, name: `surfacephp/${slug}`,
      version: '', api: '', body: '## Availability\n\nThis plugin is in development. The listed platforms are targets for development builds. A public Composer package is not available yet.'
    }))
  return [...published, ...previews].sort((a, b) => a.title.localeCompare(b.title, 'en'))
}
