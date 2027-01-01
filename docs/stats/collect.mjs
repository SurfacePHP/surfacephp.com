async function json(url) {
  const response = await fetch(url, {
    headers: typeof window === 'undefined' ? { 'User-Agent': 'SurfacePHP stats (https://surfacephp.com/stats)' } : {},
    priority: 'low',
    signal: AbortSignal.timeout(8000)
  })
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  return response.json()
}

const github = 'https://api.github.com/repos/SurfacePHP'
export function selectStudioRelease(rows) {
  // Studio first shipped in SDK 0.6.0. Ignore older stable SDKs.
  const candidates = rows.filter(row => {
    const version = /^v(\d+)\.(\d+)\.\d+(?:-[\w.-]+)?$/.exec(row.tag_name)
    return !row.draft && version && (+version[1] > 0 || +version[2] >= 6) &&
      ['linux-x64', 'windows-x64', 'macos-arm64'].every(target =>
        row.assets.some(asset => asset.name === `surface-sdk-${target}.zip`))
  }).sort((a, b) => b.published_at.localeCompare(a.published_at))
  const release = candidates.find(row => !row.prerelease) || candidates[0]
  if (!release) throw new Error('No complete SDK release with Studio')
  return {
    tag: release.tag_name,
    prerelease: release.prerelease,
    files: release.assets.map(asset => asset.name).filter(name => /^[\w.-]+$/.test(name))
  }
}

export async function studioRelease() {
  return selectStudioRelease(await json(`${github}/surface/releases?per_page=100`))
}
const platforms = [
  ['Linux', /^(?:surface-sdk|SurfacePHP-[\d.]+)-linux-.*\.zip$/],
  ['macOS', /^(?:surface-sdk|SurfacePHP-[\d.]+)-macos-.*\.zip$/],
  ['Windows', /^(?:surface-sdk|SurfacePHP-[\d.]+)-windows-.*\.zip$/],
  ['Android', /\.apk$/],
  ['iOS simulator', /-ios-simulator\.app\.zip$/]
]

async function releases(repo) {
  const rows = []
  for (let page = 1; ; page++) {
    const list = await json(`${github}/${repo}/releases?per_page=100&page=${page}`)
    for (const release of list) {
      if (release.draft) continue
      const counts = {}
      for (const asset of release.assets) {
        const platform = platforms.find(([, pattern]) => pattern.test(asset.name))?.[0]
        if (platform) counts[platform] = (counts[platform] || 0) + asset.download_count
      }
      if (Object.keys(counts).length) rows.push({
        tag: release.tag_name, date: release.published_at.slice(0, 10), counts
      })
    }
    if (list.length < 100) return rows
  }
}

export async function githubStats() {
  const [repo, surface, go] = await Promise.all([
    json(`${github}/surface`), releases('surface'), releases('go')
  ])
  if (!surface.length || !go.length) throw new Error('Incomplete releases')
  return { stars: repo.stargazers_count, surface, go }
}

export async function packagistStats() {
  const packages = await json('https://packagist.org/search.json?q=surfacephp&per_page=100')
  const downloads = Object.fromEntries(packages.results
    .filter(pkg => pkg.name.startsWith('surfacephp/'))
    .map(pkg => [pkg.name, pkg.downloads]))
  if (!Number.isFinite(downloads['surfacephp/surface'])) throw new Error('Incomplete package statistics')
  return { downloads }
}

export async function collect() {
  const [git, packages, contributors] = await Promise.all([
    githubStats(), packagistStats(), json(`${github}/surface/contributors?per_page=20`)
  ])
  return {
    updated: new Date().toISOString(), ...git, ...packages,
    contributors: contributors.filter(person => person.type === 'User').map(person => person.login)
  }
}
