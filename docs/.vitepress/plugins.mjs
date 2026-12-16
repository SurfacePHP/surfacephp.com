import { readFileSync } from 'node:fs'

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')
const groups = {
  'Device': 'background-tasks ble device force-update haptics network nfc permissions shortcuts',
  'Media': 'admob camera photos qr-scanner screenshots speech text-to-speech',
  'Interface': 'charts editor emoji-picker math rich-editor syntax-highlight terminal',
  'Data': 'calendar clipboard contacts files location native-maps',
  'Security': 'biometrics secure-storage',
  'Messaging': 'notifications push share'
}

export function plugins() {
  const { repositories } = JSON.parse(read('apps/surface-go/composer.json'))
  // Published packages that require a custom app build are not bundled in Surface Go.
  const standalone = { 'surfacephp/admob': '0.2.0' }
  return Object.entries({ ...standalone, ...repositories[0].options.versions }).map(([name, version]) => {
    const slug = name.split('/')[1]
    const source = read(`plugins/${slug}/README.md`)
    const title = source.match(/alt="SurfacePHP (.*?)"/)?.[1]
    const description = source.match(/<strong>(.*?)<\/strong>/)?.[1]
    const category = Object.keys(groups).find(key => groups[key].split(' ').includes(slug)) || 'Other'
    const api = source.match(/href="(src\/[^"]+)"/)?.[1]
    const body = source.split(/^## Sponsors\b/m)[0].match(/^## Installation\b[\s\S]*/m)?.[0]
    if (!title || !description || !api || !body) throw new Error(`Check plugins/${slug}/README.md`)
    return {
      slug, title, description, category, name, version, api,
      body: body.replaceAll('https://github.com/SurfacePHP/surface/blob/main/docs/plugin-platforms.md', '/plugin-platforms')
    }
  }).sort((a, b) => a.title.localeCompare(b.title, 'en'))
}
