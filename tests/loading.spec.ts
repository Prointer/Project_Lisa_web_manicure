import type { Response } from '@playwright/test'
import { expect, test } from './fixtures'

test.describe('телефон із щільним екраном', () => {
  test.use({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true })

  test('перше завантаження без прокрутки до 800 КБ', async ({ page }) => {
    const responses: Response[] = []
    page.on('response', (response) => responses.push(response))
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    // Рахуємо розпаковані тіла відповідей: однаково за будь-якого стискання і не менше, ніж передається мережею
    const files = await Promise.all(
      responses.map(async (response) => ({
        path: new URL(response.url()).pathname,
        kb: (await response.body()).length / 1024,
      })),
    )
    const total = files.reduce((sum, { kb }) => sum + kb, 0)
    const list = files.sort((a, b) => b.kb - a.kb).map(({ path, kb }) => `${Math.round(kb)} КБ ${path}`)
    expect(total, `Перше завантаження ${Math.round(total)} КБ:\n${list.join('\n')}`).toBeLessThanOrEqual(800)
  })
})

test('preload фото першого екрана збігається з картинкою, файли існують', async ({ page, request }) => {
  await page.goto('/')
  const preload = page.locator('link[rel="preload"][as="image"]')
  const photo = page.locator('img[fetchpriority="high"]')
  await expect(preload, 'У index.html має бути один preload фото').toHaveCount(1)
  await expect(photo, 'На першому екрані має бути одна картинка з fetchpriority=high').toHaveCount(1)

  const srcSet = (await photo.getAttribute('srcset'))!
  expect(await preload.getAttribute('imagesrcset'), 'imagesrcset у preload не такий, як srcSet картинки').toBe(srcSet)
  expect(await preload.getAttribute('imagesizes'), 'imagesizes у preload не такий, як sizes картинки').toBe(
    await photo.getAttribute('sizes'),
  )

  const urls = [await preload.getAttribute('href'), ...srcSet.split(',').map((item) => item.trim().split(' ')[0])]
  for (const url of urls) {
    // замість відсутнього файла vite preview віддає index.html, тому дивимось на тип
    const response = await request.get(url!)
    expect.soft(response.headers()['content-type'], `Немає файла ${url}`).toMatch(/^image\//)
  }
})

test('немає помилок у консолі й невдалих запитів, також після прокрутки', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()} ${message.location().url}`)
  })
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  page.on('requestfailed', (request) => errors.push(`запит не вдався: ${request.url()}`))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
    // замість відсутнього файла vite preview віддає index.html з кодом 200
    const type = response.request().resourceType()
    if (type !== 'document' && response.headers()['content-type']?.startsWith('text/html')) {
      errors.push(`немає файла (${type}): ${response.url()}`)
    }
  })

  await page.goto('/', { waitUntil: 'networkidle' })
  // відкладені картинки вантажаться, коли до них доходять
  for (const image of await page.locator('img').all()) {
    await image.evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
    await expect(image, 'Картинка не завантажилась').toHaveJSProperty('complete', true)
    await expect(image, `Картинка порожня: ${await image.getAttribute('src')}`).not.toHaveJSProperty('naturalWidth', 0)
  }
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await page.evaluate(() => document.fonts.ready)

  expect(errors, 'Помилки під час завантаження').toEqual([])
})
