import { plugins } from './plugins.mjs'

export default {
  watch: ['../../plugins/*/README.md', '../../apps/surface-go/composer.json'],
  load() {
    return plugins().map(({ body, api, ...card }) => card)
  }
}
