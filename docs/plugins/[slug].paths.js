import { plugins } from '../.vitepress/plugins.mjs'

export default {
  paths() {
    const all = plugins()
    return all.map(({ slug, name, title, category, version, description, api, body, platforms }) => {
      const related = all.filter(item => item.slug !== slug && item.category === category).slice(0, 3)
      return {
        params: { slug, name, category, version, api, platforms },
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

${body}

## More in ${category}

${related.map(item => `- [${item.title}](/plugins/${item.slug})${item.version ? '' : ' (in development)'} - ${item.description}`).join('\n')}
`
      }
    })
  }
}
