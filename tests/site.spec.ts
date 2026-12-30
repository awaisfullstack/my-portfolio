import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('portfolio navigation, projects, contact and résumé', async ({ page }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Muhammad')
  expect(
    await page.locator('.avatar').evaluate((img: HTMLImageElement) => img.naturalWidth),
  ).toBeGreaterThan(500)
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
  if (testInfo.project.name === 'mobile') {
    await expect(page.locator('.react')).toHaveCSS('animation-name', 'none')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.getByRole('link', { name: 'Experience' }).click()
    await expect(page.locator('nav')).toBeHidden()
    await expect(page.getByText('Brackets (Pvt.) Ltd.')).toBeInViewport()
    await page.locator('.brand').click()
  } else {
    await expect(page.locator('.react')).toHaveCSS('animation-name', 'float')
  }
  const download = page.waitForEvent('download')
  await page.getByText('Download CV').click()
  const cv = await readFile(await (await download).path())
  expect(cv.subarray(0, 4).toString()).toBe('%PDF')

  await page.getByText('View projects').click()
  for (const name of ['WorkSync', 'Caisro', 'MERN Dashboard']) {
    const card = page.getByRole('button', { name: new RegExp(name) })
    if (name !== 'WorkSync') await card.scrollIntoViewIfNeeded()
    await expect(card).toBeInViewport()
    await card.click()
    const dialog = page.getByRole('dialog', { name })
    await expect(dialog).toBeVisible()
    expect(await dialog.locator('li').count()).toBeGreaterThan(2)
    if (name === 'Caisro') await page.keyboard.press('Escape')
    else await page.getByRole('button', { name: 'Close project' }).click()
    await expect(dialog).toBeHidden()
  }

  await page.getByRole('link', { name: 'Let’s talk' }).click()
  await expect(page.locator('a[href^="mailto:"]')).toBeInViewport()
  await page.getByRole('button', { name: 'Copy email' }).click()
  await expect(page.getByRole('status')).toHaveText('Email copied')
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page.locator('h1')).toBeInViewport()
  expect(errors).toEqual([])
})
