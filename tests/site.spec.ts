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
    await expect(page.locator('#experience').getByText('Brackets (Pvt.) Ltd.')).toBeInViewport()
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

test('single-page navigation, CV skills and certificates', async ({ page }, testInfo) => {
  await page.goto('/')
  await expect(page.locator('main section[id]')).toHaveCount(7)
  await expect(page.locator('h1')).toHaveCount(1)
  const initialPage = await page.evaluate(() => performance.timeOrigin)
  for (const name of ['Skills', 'Certificates', 'Contact', 'Projects']) {
    if (testInfo.project.name === 'mobile') await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('nav').getByText(name, { exact: true }).click()
    const anchor = '#' + name.toLowerCase()
    await expect(page).toHaveURL('/' + anchor)
    await expect(page.locator(anchor + ' h2').first()).toBeInViewport()
    await expect(page.locator('nav [aria-current]')).toHaveText(name)
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(initialPage)
    if (name === 'Projects') break
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
    if (name === 'Skills') {
      for (const skill of [
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'Redux Toolkit',
        'RTK Query',
        'Next.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'REST APIs',
        'NestJS',
        'PostgreSQL',
        'SQL',
        'Sequelize',
        'Git',
        'GitHub',
        'Python',
        'GenAI',
        'Cloud computing',
        'Workflow automation',
      ]) {
        await expect(page.locator('.skill-grid').getByText(skill, { exact: true })).toBeVisible()
      }
    } else if (name === 'Certificates') {
      await expect(page.locator('.certificate')).toHaveCount(5)
    } else {
      await page.getByText('Open email draft').click()
      await expect(page.locator('input[name=name]')).toBeFocused()
    }
  }
})

test('all nine galleries, video playback and demo links', async ({ page }) => {
  test.setTimeout(90000)
  await page.goto('/')
  const cards = page.locator('.card')
  await expect(cards).toHaveCount(9)
  for (const card of await cards.all()) {
    await card.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true)
    for (const i of [1, 2]) {
      await dialog.getByLabel('Show image ' + i).click()
      // The outgoing and incoming slides briefly share the same grid cell.
      const slide = dialog.locator('img.media')
      await expect(slide).toHaveCount(1)
      await expect(slide).toHaveAttribute('alt', new RegExp('view ' + i + '$'))
      await expect
        .poll(() => slide.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0)
    }
    await dialog.getByLabel('Show video').click()
    await expect
      .poll(() => dialog.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime))
      .toBeGreaterThan(0)
    await expect(dialog.getByRole('link')).toHaveAttribute('href', /demo=/)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  }
  await page.goto('/?demo=scribe')
  await expect(page.locator('h1')).toHaveText('Scribe AI')
})

test('previous page URLs reach the matching section', async ({ page }) => {
  for (const section of ['skills', 'certificates', 'contact']) {
    await page.goto('/' + section + '/')
    await expect(page).toHaveURL('/#' + section)
    await expect(page.locator('#' + section + ' h2')).toBeInViewport()
  }
})

test('each certificate opens its details and a full-size image', async ({ page }) => {
  await page.goto('/#certificates')
  const cards = page.locator('.certificate')
  await expect(cards).toHaveCount(5)
  for (const [i, card] of (await cards.all()).entries()) {
    const trigger = card.getByRole('button')
    const name = await card.locator('h3').innerText()
    await trigger.click()
    const modal = page.getByRole('dialog', { name })
    await expect(modal).toBeVisible()
    await expect(modal.getByText('Related skills')).toBeVisible()
    const photo = modal.getByRole('img')
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0)
    await expect(modal.getByRole('link')).toHaveAttribute('href', (await photo.getAttribute('src'))!)
    expect(await modal.evaluate((d) => d.scrollWidth <= d.clientWidth)).toBe(true)
    if (i % 2) await page.keyboard.press('Escape')
    else await modal.getByRole('button', { name: 'Close certificate' }).click()
    await expect(modal).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})
