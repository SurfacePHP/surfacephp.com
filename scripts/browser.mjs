import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const origin = process.argv[2]
  const page = await browser.newPage({ baseURL: origin, permissions: ['clipboard-read', 'clipboard-write'] })
  page.setDefaultTimeout(12000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 860 })
    for (const path of ['/', '/plugins/money', '/plugins/stripe', '/catalog?collection=extra']) {
      const response = await page.goto(path)
      assert.equal(response.status(), 200, path)
      await page.locator('h1').first().waitFor()
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} overflows at ${width}px`)
    }
    const status = page.locator('.count [role=status]')
    await status.filter({ hasText: '16 plugins' }).waitFor()
    await page.getByRole('searchbox', { name: 'Search plugins' }).fill('stripe')
    await status.filter({ hasText: /^1 plugin$/ }).waitFor()
    await page.getByRole('button', { name: 'Copy install command for Stripe' }).click()
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'surface plugin add stripe')
    await page.getByText('Reset filters').click()
    await status.filter({ hasText: '100 plugins' }).waitFor()
    await page.getByRole('button', { name: 'Next page' }).click()
    await status.filter({ hasText: 'Page 2' }).waitFor()
    for (const [label, count] of [['Surface Go', 33], ['Built into SDK', 50], ['Main catalog', 84]]) {
      await page.locator('.collections button').filter({ hasText: label }).click()
      await status.filter({ hasText: `${count} plugins` }).waitFor()
    }
    await page.getByRole('checkbox', { name: 'tvOS' }).check()
    await status.filter({ hasText: /^3 plugins$/ }).waitFor()
    console.log(origin, width, 'catalog OK')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
