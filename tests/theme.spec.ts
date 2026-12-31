import { expect, test } from '@playwright/test'

test('system theme and saved preference work across the portfolio and demo', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  const root = page.locator('html')
  const light = page.getByRole('button', { name: 'Switch to light mode' })
  const dark = page.getByRole('button', { name: 'Switch to dark mode' })

  await expect(root).toHaveCSS('background-color', 'rgb(11, 17, 32)')
  await expect(light).toBeInViewport()
  await light.click()
  await expect(root).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await page.reload()
  await expect(dark).toBeVisible()
  await page.goto('/?demo=scribe')
  await dark.press('Enter')
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await expect(light).toBeVisible()
  await expect(root).toHaveCSS('color-scheme', 'dark')
  for (const selector of ['.card', '.certificate button']) {
    await page.locator(selector).first().click()
    await expect(page.getByRole('dialog')).toHaveCSS('background-color', 'rgb(19, 30, 51)')
    await page.keyboard.press('Escape')
  }
})

test('switch works with browser storage blocked', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Storage blocked', 'SecurityError')
      },
    })
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
})
