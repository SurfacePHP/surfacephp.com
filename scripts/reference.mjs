import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

// Run from the repository root: surface --nsh-api | node scripts/reference.mjs
const { components, services, modules, classes } = JSON.parse(readFileSync(0, 'utf8'))
const dir = 'docs/reference'
mkdirSync(dir, { recursive: true })
const write = (slug, title, body) => writeFileSync(`${dir}/${slug}.md`,
  `---\neditLink: false\n---\n\n# ${title}\n\n${body.trim()}\n`)
const code = name => '`' + name + '`'
const list = names => names.map(code).join(', ')
const field = (name, values) => values.length ? `**${name}:** ${list(values)}\n\n` : ''
const signature = fn => fn.name + (fn.getter || fn.kind === 'getter' ? '' :
  '(' + fn.parameters.map(p => p.name + (p.optional ? '?' : '')).join(', ') + ')')
console.log({ components: components.length, services: services.length, modules: modules.length, classes: classes.length })
const source = 'Linux SDK 1.0.0 · `surface --nsh-api`. An exported name does not guarantee support on every target.'
const groups = {
  layout: ['Layout & windows', /^(View|Window|List|Scroll|Dock|Resizable|Split|Native|Overlay|TitleBar|WebView)/],
  controls: ['Inputs & controls', /^(Button|Calendar|Checkbox|Color|Combobox|Date|Emoji|Input|Number|Otp|Photos|Progress|Radio|Select|Slider|Switch|Time|Toggle)/],
  graphics: ['Graphics & charts', /^(Arc|Area|Bar|Canvas|Cell|Dot|Gpu|Grid|Image|Line|Pie|Plot|Radial|Rule|Sankey|Shader|Svg|Treemap|Video)/],
  content: ['Text & data', /^(Avatar|DataTable|Diff|Editor|Pagination|Rich|Tabl|Terminal|Text|Tree)/],
  navigation: ['Navigation & overlays', /.*/]
}
let index = `${source}

Use the exact export name as the second argument to \`Surface\\Nsh\`. For example:

\`\`\`php
new \\Surface\\Nsh('greeting', 'Text', attributes: ['text' => 'Hello'])
\`\`\`

Use [PHP wrappers](/guide/layout) for common controls. Wrapper arguments can differ
from the raw component properties. See [Native API](/wiki/Native-API#nsh-components)
for handlers, slots and render callbacks.\n`
const group = item => Object.keys(groups).find(key => groups[key][1].test(item.name))
for (const [slug, [title]] of Object.entries(groups)) {
  const items = components.filter(c => group(c) === slug)
  index += `\n## [${title}](./${slug})\n\n` +
    items.map(c => `[${c.name}](./${slug}#${c.name.toLowerCase()})`).join(' · ') + '\n'
  let body = `[All components](./components) · ${source}\n\nProperties are optional unless marked required. Pass event names as keys in \`handlers\`.\n\n`
  for (const c of items) {
    body += `## ${c.name}\n\n${code(c.kind)}\n\n`
    for (const kind of ['value', 'children', 'slot', 'renderer']) {
      body += field(({ value: 'Props', children: 'Children', slot: 'Slots', renderer: 'Render callbacks' })[kind],
        c.props.filter(p => p.kind === kind).map(p => p.name + (p.optional ? '' : ' (required)')))
    }
    body += field('Events', c.events) + field('Methods', c.methods.map(signature))
  }
  write(slug, title, body)
}
write('components', 'Component index', index)
let serviceText = `${source}

Pass the full, case-sensitive name to \`Nsh::call()\`. For example, inside a button handler:

\`\`\`php
\\Surface\\Nsh::call('Platform.info', then: function ($info, $error) use ($label) {
    $label->set($error ?? $info['os']);
});
\`\`\`

Here \`$label\` is a [string signal](/guide/signals). For module exports and object
methods see [Modules & classes](./bindings).\n`
for (const prefix of [...new Set(services.map(s => s.split('.')[0]))].sort()) {
  serviceText += `\n## ${prefix}\n\n${list(services.filter(s => s.split('.')[0] === prefix))}\n`
}
write('services', 'Native services', serviceText)
let bindings = `${source}

Use \`Nsh::module()\` for module calls and \`NshClass\` for native handles.
See [calling native code](/wiki/Native-API#nsh-components) for examples.
A trailing \`?\` marks an optional argument. Getters appear without parentheses.\n`
for (const [title, entries] of [['Modules', modules], ['Classes', classes]]) {
  bindings += `\n## ${title}\n`
  for (const item of entries) {
    bindings += `\n### ${item.name}\n\n${code(item.module)}\n\n` + field('Constants', item.constants ?? [])
    for (const fn of item.functions ?? item.members) {
      const flags = [fn.getter ? 'getter' : fn.kind, fn.async && 'async', fn.dispatchable === false && 'not dispatchable']
      bindings += `- ${code(signature(fn))} - ${flags.filter(Boolean).join(', ')}\n`
    }
  }
}
write('bindings', 'Modules & classes', bindings)
