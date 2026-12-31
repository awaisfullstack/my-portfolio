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

test('hero decorations and project previews respond to pointer motion only when enabled', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  const reduced = testInfo.project.use.reducedMotion === 'reduce'
  const tile = page.locator('.react')
  await expect(page.getByRole('heading', { name: 'Muhammad Awais' })).toBeVisible()
  await expect(page.locator('[data-letter]').last()).toHaveCSS('opacity', '1')
  await page.mouse.move(96, 170)
  if (reduced) {
    await expect(tile).toHaveCSS('--dx', '0')
  } else {
    await expect(tile).not.toHaveCSS('--dx', '0')
  }

  const frame = page.locator('.card').first().locator('img').locator('..')
  await frame.hover({ position: { x: 45, y: 45 } })
  if (reduced) {
    await expect(frame).toHaveCSS('transform', 'none')
  } else {
    await expect(frame).not.toHaveCSS('transform', 'none')
    await page.mouse.move(0, 0)
    await expect(frame).toHaveCSS('transform', 'none')
  }
})
