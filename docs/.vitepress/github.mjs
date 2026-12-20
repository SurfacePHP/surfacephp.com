import { execFileSync } from 'node:child_process'

// Local builds can hit the anonymous GitHub API limit.
export function githubCli(path) {
  return JSON.parse(execFileSync('gh', ['api', path], {
    encoding: 'utf8', timeout: 8000, maxBuffer: 8 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore']
  }))
}

export async function mobileDownloads(repo) {
  const path = `repos/SurfacePHP/${repo}/releases?per_page=20`
  const fallback = `https://github.com/SurfacePHP/${repo}/releases/latest`
  let releases
  try {
    const response = await fetch(`https://api.github.com/${path}`, { signal: AbortSignal.timeout(8000) })
    if (!response.ok) throw new Error(`GitHub: ${response.status}`)
    releases = await response.json()
  } catch {
    try {
      releases = githubCli(path)
    } catch {
      return { android: fallback, ios: fallback }
    }
  }
  const assets = releases.filter(row => !row.draft && !row.prerelease).flatMap(row => row.assets)
  const asset = suffix => assets.find(file => file.name.endsWith(suffix))?.browser_download_url || fallback
  return { android: asset('.apk'), ios: asset('-ios-simulator.app.zip') }
}
