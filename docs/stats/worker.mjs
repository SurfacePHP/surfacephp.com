import { githubStats, packagistStats } from './collect.mjs'

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/stats' || request.method !== 'GET') {
      return env.ASSETS.fetch(request)
    }
    const key = new Request(`${url.origin}/api/stats`)
    const cached = await caches.default.match(key)
    if (cached) return cached
    try {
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
      return Response.json({ error: 'Stats unavailable' }, { status: 503 })
    }
  }
}
