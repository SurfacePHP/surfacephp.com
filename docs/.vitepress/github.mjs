import { execFileSync } from 'node:child_process'

// Local builds can hit the anonymous GitHub API limit.
export function githubCli(path) {
  return JSON.parse(execFileSync('gh', ['api', path], {
    encoding: 'utf8', timeout: 8000, maxBuffer: 8 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore']
  }))
}

export function mobileDownloads(repo) {
  const base = `https://github.com/SurfacePHP/${repo}/releases/download/v1.0.0/surface-${repo}-1.0.0`
  return repo === 'go' ? { android: `${base}.apk`, ios: `${base}-ios-simulator.app.zip` } : { android: `${base}.apk` }
}
