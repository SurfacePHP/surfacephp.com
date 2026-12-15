import { collect } from '../stats/collect.mjs'
import snapshot from '../stats/snapshot.json'

export default {
  async load() {
    try {
      return await collect()
    } catch (error) {
      console.warn(`Using saved project stats: ${error.message}`)
      return snapshot
    }
  }
}
