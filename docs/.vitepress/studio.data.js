import { githubCli } from './github.mjs'
import { selectStudioRelease, studioRelease } from '../stats/collect.mjs'

export default {
  async load() {
    try {
      return await studioRelease()
    } catch (error) {
      try {
        return selectStudioRelease(githubCli('repos/SurfacePHP/surface/releases?per_page=100'))
      } catch {
        console.warn(`Studio downloads will load at runtime: ${error.message}`)
        return null
      }
    }
  }
}
