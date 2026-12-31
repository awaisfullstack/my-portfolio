import { expect, test } from '@playwright/test'

test('cards enter once and stay readable with reduced motion', async ({ page }, testInfo) => {
  await page.goto('/')
  const card = page.locator('.skill-grid article').first()
  const reduced = testInfo.project.use.reducedMotion === 'reduce'
  const progress = page.locator('header > [aria-hidden]')
  if (reduced) {
    await expect(progress).toBeHidden()
    await expect(card).toHaveCSS('opacity', '1')
  } else {
    await expect(card).toHaveCSS('opacity', '0')
  }

  await card.evaluate((element) => element.scrollIntoView({ behavior: 'instant', block: 'center' }))
  await expect(card).toHaveCSS('opacity', '1')
  if (!reduced) await expect(progress).toBeVisible()
  await expect(card).toHaveCSS('transform', 'none')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(card).not.toBeInViewport()
  await expect(card).toHaveCSS('opacity', '1')
})
