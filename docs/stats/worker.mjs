import { githubStats, packagistStats, studioRelease } from './collect.mjs'

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const studio = url.pathname === '/api/studio'
    if ((!studio && url.pathname !== '/api/stats') || request.method !== 'GET') {
      return env.ASSETS.fetch(request)
    }
    const key = new Request(url.origin + url.pathname)
    const cached = await caches.default.match(key)
    if (cached) return cached
    try {
      if (studio) {
        const response = Response.json(await studioRelease(), {
          headers: { 'Cache-Control': 'public, max-age=300' }
        })
        ctx.waitUntil(caches.default.put(key, response.clone()))
        return response
      }
      const [git, packages] = await Promise.allSettled([githubStats(), packagistStats()])
      const unavailable = [git, packages].filter(result => result.status === 'rejected')
      for (const failure of unavailable) console.error(failure.reason.message)
      if (unavailable.length === 2) throw new Error('Sources unavailable')
      const response = Response.json({ ...git.value, ...packages.value, updated: new Date().toISOString() }, {
        headers: { 'Cache-Control': `public, max-age=${unavailable.length ? 600 : 3600}` }
      })
      ctx.waitUntil(caches.default.put(key, response.clone()))
      return response
    } catch (error) {
      console.error(error.message)
      return Response.json({ error: studio ? 'Downloads unavailable' : 'Stats unavailable' }, { status: 503 })
    }
  }
}
