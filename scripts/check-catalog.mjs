import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { plugins } from '../docs/.vitepress/plugins.mjs'

const dist = '.vitepress/dist'
const read = path => readFileSync(path, 'utf8')
const sitemap = read(`${dist}/sitemap.xml`)
const all = plugins()
assert.equal(all.length, 100)
assert.equal(all.filter(p => p.go).length, 33)
assert.equal(all.filter(p => p.source === 'sdk').length, 50)
assert.equal(readdirSync(`${dist}/plugins`).filter(file => file.endsWith('.html')).length, 100)
for (const key of ['main', 'extra']) {
  const { packages } = JSON.parse(read(`${process.env.RUNNER_TEMP}/${key}.json`))
  if (key === 'main') delete packages['surfacephp/dev-client']
  const entries = all.filter(p => (p.source === 'extra') === (key === 'extra'))
  assert.deepEqual(entries.map(p => p.name).sort(), Object.keys(packages).sort())
  for (const { name, slug, version, source } of entries) {
    assert.equal(packages[name].version, version)
    const html = read(`${dist}/plugins/${slug}.html`)
    const repo = source === 'sdk' ? `surface/tree/v1.0.0/packages/${slug}` : `${slug}/tree/v${version}`
    assert.ok(html.includes(`https://github.com/SurfacePHP/${repo}/src`), slug)
    assert.ok(html.replace(/<[^>]*>/g, '').includes(`surface plugin add ${slug}`), slug)
    assert.ok(!html.includes('In development'), slug)
    assert.ok(sitemap.includes(`/plugins/${slug}<`), slug)
  }
  console.log(key, entries.length, 'plugin pages verified')
}
