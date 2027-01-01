import { plugins } from './plugins.mjs'

export default {
  watch: ['../../plugins/catalog.json', '../../plugins/*/README.md', '../../apps/surface-go/composer.json', './plugins.mjs', './platforms.js'],
  load() {
    return plugins().map(({ body, ...card }) => card)
  }
}
