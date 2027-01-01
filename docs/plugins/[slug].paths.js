import { plugins } from '../.vitepress/plugins.mjs'

export default {
  paths() {
    const all = plugins()
    return all.map(({ slug, name, title, category, version, description, source, go, body, platforms }) => {
      const related = all.filter(item => item.slug !== slug && item.category === category).slice(0, 3)
      return {
        params: { slug, name, category, version, source, go, platforms },
        content: `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
sidebar: false
editLink: false
outline: 2
prev: false
next: false
---

<script setup>
import PluginHeader from '../.vitepress/PluginHeader.vue'
</script>

<PluginHeader />

## Installation

${source === 'extra' ? 'First [configure the extra catalog](/guide/plugins#extra-catalog).' : 'Use the [main catalog in the full SDK kit](/guide/plugins#main-catalog).'} Run inside your project:

\`\`\`sh
surface plugin add ${slug}
\`\`\`

${go ? 'Included in [Surface Go](/go). Install the PHP package on the development computer too.' : 'Outside the [Surface Go](/go) bundle. For new native code, rebuild your app or [custom Dev Client](/wiki/Dev-Client).'}

## Package notes

${body}

## More in ${category}

${related.map(item => `- [${item.title}](/plugins/${item.slug}) - ${item.description}`).join('\n')}
`
      }
    })
  }
}
