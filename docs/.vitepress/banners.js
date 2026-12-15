const images = import.meta.glob('../../plugins/*/docs/banner.svg', {
  eager: true, query: '?url', import: 'default'
})

export const banner = slug => images[`../../plugins/${slug}/docs/banner.svg`]
