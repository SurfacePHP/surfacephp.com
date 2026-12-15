import { defineConfig } from 'vitepress'
import { copyFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const repo = 'https://github.com/SurfacePHP/surface'
const origin = 'https://surfacephp.com'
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
  description: 'Build desktop and mobile apps in PHP with native components or your existing web framework.',
  appearance: true,
  cleanUrls: true,
  buildEnd({ outDir }) {
    copyFileSync(new URL('../../installer/install.sh', import.meta.url), join(outDir, 'install'))
  },
  transformPageData(page) {
    page.frontmatter.navbar = false
  },
  head: [['link', { rel: 'icon', href: logo }]],
  sitemap: { hostname: origin },
  transformHead({ pageData, siteData }) {
    const url = `${origin}/${pageData.relativePath.replace(/(?:^index)?\.md$/, '')}`
    const title = `${pageData.title} | SurfacePHP`
    const description = pageData.description || siteData.description
    const go = pageData.relativePath === 'go.md'
    const image = `${origin}/${go ? 'surface-go' : 'surfacephp'}-og.png`
    const alt = go ? 'Surface Go — Live preview of a PHP app on Android.' :
      'SurfacePHP — Take PHP beyond the browser. Desktop and mobile views of a task list.'
    const tags = {
      'og:type': 'website', 'og:site_name': 'SurfacePHP', 'og:url': url,
      'og:title': title, 'og:description': description,
      'og:image': image, 'og:image:type': 'image/png', 'og:image:alt': alt,
      'og:image:width': '1200', 'og:image:height': '630',
      'twitter:card': 'summary_large_image', 'twitter:image': image,
      'twitter:image:alt': alt, 'twitter:title': title, 'twitter:description': description
    }
    return Object.entries(tags).map(([key, content]) =>
      ['meta', { [key.startsWith('og:') ? 'property' : 'name']: key, content }]
    )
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
        'Surface Go': '/wiki/Surface-Go'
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
