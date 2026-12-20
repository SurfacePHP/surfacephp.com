import { defineConfig } from 'vitepress'
import { createHash } from 'node:crypto'
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { cardName, descriptions, renderCard } from './seo.mjs'

const cards = new Map()

const repo = 'https://github.com/SurfacePHP/surface'
const origin = 'https://surfacephp.com'
const titleTemplate = ':title - SurfacePHP'
const mark = readFileSync(new URL('../../resources/branding/mark.svg', import.meta.url), 'utf8')
const logo = `data:image/svg+xml,${encodeURIComponent(mark)}`
function codeTheme(type, foreground, accent, muted) {
  return {
    name: `surface-${type}`, type, fg: foreground, bg: 'transparent',
    settings: [
      { settings: { foreground } },
      { scope: ['keyword', 'storage', 'string', 'entity.name.function', 'constant.numeric'], settings: { foreground: accent } },
      { scope: 'comment', settings: { foreground: muted, fontStyle: 'italic' } }
    ]
  }
}
const section = (text, pages) => ({
  text,
  items: Object.entries(pages).map(([label, link]) => ({ text: label, link }))
})

export default defineConfig({
  title: 'SurfacePHP',
  titleTemplate,
  description: 'Build desktop and mobile apps in PHP with native components or your existing web framework.',
  appearance: true,
  cleanUrls: true,
  buildEnd({ outDir }) {
    // VitePress embeds its theme, platform and build-specific page map in every page.
    const index = readFileSync(join(outDir, 'index.html'), 'utf8')
    const hashes = []
    for (const [, attributes, body] of index.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (!/id="check-(dark-mode|mac-os)"/.test(attributes) && !body.startsWith('window.__VP_HASH_MAP__=')) continue
      hashes.push(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
    }
    if (hashes.length !== 3) throw new Error('Review VitePress inline scripts before publishing')
    const styles = new Set()
    for (const file of readdirSync(outDir, { recursive: true })) {
      if (!file.endsWith('.html')) continue
      const html = readFileSync(join(outDir, file), 'utf8')
      for (const [, style] of html.matchAll(/\sstyle="([^"]*)"/g)) {
        if (style && !/^(?:position:relative;|--vp-vh:0px;|width:\d+(?:\.\d+)?%;|(?:--shiki-(?:light|dark)(?:-font-style)?:(?:#[\da-fA-F]{6}|italic);)+)$/.test(style)) {
          throw new Error(`Review inline style on ${file}: ${style}`)
        }
        styles.add(`'sha256-${createHash('sha256').update(style).digest('base64')}'`)
      }
    }
    const policy = [
      "default-src 'self'", "base-uri 'none'", "object-src 'none'", "frame-ancestors 'none'",
      "form-action 'self'", `script-src 'self' ${hashes.join(' ')}`,
      // VueUse temporarily disables transitions when switching color mode.
      "style-src 'self' 'sha256-skqujXORqzxt1aE0NNXxujEanPTX6raoqSscTV/Ww/Y='",
      `style-src-attr 'unsafe-hashes' ${[...styles].sort().join(' ')}`,
      "img-src 'self' data: https://github.com https://avatars.githubusercontent.com",
      "font-src 'self' data:", "worker-src 'self' blob:"
    ].join('; ')
    if (policy.length > 1950) throw new Error('CSP exceeds Cloudflare header line budget')
    const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8')
    writeFileSync(join(outDir, '_headers'), headers.replace('/*\n', `/*\n  Content-Security-Policy: ${policy}\n`))
    copyFileSync(new URL('../../installer/install.sh', import.meta.url), join(outDir, 'install'))
    for (const [slug, page] of cards) renderCard(outDir, slug, page)
  },
  transformPageData(page) {
    page.frontmatter.navbar = false
    const slug = page.relativePath.replace(/\.md$/, '')
    if (!page.description) {
      page.description = descriptions[slug] || (slug.startsWith('reference/')
        ? `SurfacePHP ${page.title.toLowerCase()} reference. Look up PHP signatures, parameters and available native APIs for desktop and mobile apps.`
        : '')
    }
    if (slug.startsWith('plugins/')) {
      page.titleTemplate = ':title - SurfacePHP Plugins'
      if (!page.params.version) page.description = `In development. ${page.description}`
    }
    if (/^(wiki|guide|reference)\//.test(page.relativePath)) page.titleTemplate = ':title - SurfacePHP Docs'
  },
  head: [['link', { rel: 'icon', href: logo }]],
  sitemap: { hostname: origin },
  transformHead({ pageData, siteData }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return [['meta', { name: 'robots', content: 'noindex' }]]
    const slug = pageData.relativePath.replace(/\.md$/, '')
    const url = `${origin}/${slug === 'index' ? '' : slug}`
    const title = (pageData.titleTemplate || titleTemplate).replace(':title', pageData.title || siteData.title)
    const description = pageData.description || siteData.description
    cards.set(slug, { title: pageData.title, params: pageData.params })
    const image = `${origin}/og/${cardName(slug)}`
    const alt = title
    const tags = {
      'og:type': /^(wiki|guide|reference)\//.test(slug) ? 'article' : 'website',
      'og:locale': 'en_US', 'og:site_name': 'SurfacePHP', 'og:url': url,
      'og:title': title, 'og:description': description,
      'og:image': image, 'og:image:type': 'image/png', 'og:image:alt': alt,
      'og:image:width': '1200', 'og:image:height': '630',
      'twitter:card': 'summary_large_image', 'twitter:image': image,
      'twitter:image:alt': alt, 'twitter:title': title, 'twitter:description': description
    }
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { name: 'robots', content: 'index,follow,max-image-preview:large' }],
      ...Object.entries(tags).map(([key, content]) =>
        ['meta', { [key.startsWith('og:') ? 'property' : 'name']: key, content }])
    ]
  },
  markdown: {
    theme: {
      light: codeTheme('light', '#171717', '#006a47', '#626262'),
      dark: codeTheme('dark', '#f6f6f6', '#71e5ae', '#bdbdbd')
    },
    config(md) {
      const render = md.renderer.rules.link_open
      md.renderer.rules.link_open = (tokens, i, ...args) => {
        const link = tokens[i].attrGet('href')
        if (link.startsWith('../../') || link.startsWith('../platform/') || link.endsWith('private-beta-audit.md')) {
          const path = link.endsWith('private-beta-audit.md') ? 'docs/private-beta-audit.md' : link.replace(/^(\.\.\/)+/, '')
          tokens[i].attrSet('href', `${repo}/blob/main/${path}`)
        }
        return render(tokens, i, ...args)
      }
    }
  },
  themeConfig: {
    search: { provider: 'local' },
    editLink: {
      pattern: 'https://github.com/SurfacePHP/surfacephp.com/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    sidebar: [
      section('Start here', {
        'Overview': '/wiki/Home',
        'Installation': '/guide/install',
        'Surface Studio': '/wiki/Surface-Studio',
        'Your first app': '/wiki/Getting-Started',
        'Project structure': '/guide/project'
      }),
      section('Native apps', {
        'Layout & styling': '/guide/layout',
        'Signals & events': '/guide/signals',
        'Forms & validation': '/guide/forms',
        'Navigation': '/guide/navigation',
        'Lists & identity': '/guide/lists',
        'Local storage': '/guide/storage',
        'Responsive screens': '/guide/screens'
      }),
      section('Web & mobile', {
        'Web Mode': '/guide/web',
        'Hybrid apps': '/wiki/Hybrid',
        'Surface Go': '/wiki/Surface-Go',
        'Dev Client': '/wiki/Dev-Client'
      }),
      section('Plugins', {
        'Install a plugin': '/guide/plugins',
        'Plugin catalog': '/catalog',
        'Platform support': '/plugin-platforms',
        'Build a plugin': '/plugins'
      }),
      section('Test & ship', {
        'Testing': '/guide/testing',
        'Build & distribute': '/guide/build',
        'Troubleshooting': '/guide/troubleshooting'
      }),
      section('Reference', {
        'CLI commands': '/guide/cli',
        'Native API': '/wiki/Native-API',
        'Component index': '/reference/components',
        'Native services': '/reference/services',
        'Modules & classes': '/reference/bindings'
      }),
      section('Project', {
        'Development': '/wiki/Development',
        'Roadmap': '/wiki/Roadmap',
        'Releases': `${repo}/releases`
      })
    ]
  }
})
