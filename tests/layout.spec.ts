import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, test } from './fixtures'

// Елементи й тексти, що виходять за край вікна. overflow: hidden ховає прокрутку, тому міряємо самі рамки.
// Пропускаємо вміст горизонтальних стрічок (overflow-x: auto/scroll) і неактивні слайди (inert).
const findOverflow = (page: Page) =>
  page.evaluate(() => {
    const width = document.documentElement.clientWidth
    const isExpected = (element: Element) => {
      if (element.closest('[inert]')) return true
      for (let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
        if (['auto', 'scroll'].includes(getComputedStyle(parent).overflowX)) return true
      }
      return false
    }
    const found: string[] = []
    const check = (rects: DOMRectList, element: Element) => {
      for (const { left, right, width: size } of rects) {
        if (size === 0 || (left >= -1 && right <= width + 1) || isExpected(element)) continue
        const text = element.textContent?.trim().slice(0, 40)
        found.push(`<${element.tagName.toLowerCase()} class="${element.getAttribute('class') ?? ''}"> "${text}": від ${Math.round(left)} до ${Math.round(right)} px`)
        return
      }
    }
    for (const element of document.body.querySelectorAll('*')) {
      check(element.getClientRects(), element)
      for (const node of element.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue
        const range = document.createRange()
        range.selectNodeContents(node)
        check(range.getClientRects(), element)
      }
    }
    return found
  })

// Прямокутник картинки з пляшечками. Це ::after секції, тому розміри беремо через протокол Chrome
const pictureBox = async (page: Page) => {
  const session = await page.context().newCDPSession(page)
  const { result } = await session.send('Runtime.evaluate', {
    expression: `[...document.querySelectorAll('section')].find((s) => s.querySelector('h2')?.textContent === 'Sterylizacja')`,
  })
  const { node } = await session.send('DOM.describeNode', { objectId: result.objectId })
  const picture = node.pseudoElements?.find(({ pseudoType }) => pseudoType === 'after')
  expect(picture, 'У "Sterylizacja" не знайдено картинку (::after секції)').toBeTruthy()
  const { model } = await session.send('DOM.getBoxModel', { backendNodeId: picture!.backendNodeId })
  const [left, top, , , right, bottom] = model.border
  return { left, top, right, bottom }
}

for (const width of [320, 375, 820, 1440, 2560]) {
  test(`ширина ${width} px: без бічної прокрутки, кнопка в шапці, пляшечки`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')

    const button = page.getByRole('banner').getByRole('link', { name: 'Umów wizytę' })
    await expect(button, 'Кнопку запису в шапці не видно').toBeInViewport({ ratio: 1 })
    const lines = await button.evaluate((element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size
    })
    expect(lines, 'Текст кнопки в шапці переноситься').toBe(1)

    await page.evaluate(() => document.fonts.ready)
    const scrollExtra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect.soft(scrollExtra, 'Сторінка прокручується вбік на стільки px').toBeLessThanOrEqual(0)
    expect.soft(await findOverflow(page), 'Виходить за край вікна').toEqual([])

    const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Sterylizacja' }) })
    const links = await section.getByRole('link').all()
    expect(links.length, 'У "Sterylizacja" немає посилання').toBeGreaterThan(0)
    for (const link of links) {
      await link.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
      const picture = await pictureBox(page)
      const box = (await link.boundingBox())!
      const overlaps =
        picture.left < box.x + box.width && picture.right > box.x && picture.top < box.y + box.height && picture.bottom > box.y
      expect.soft(overlaps, 'Картинка з пляшечками накриває посилання в "Sterylizacja"').toBe(false)
      // кути й середина посилання мають натискатися саме на нього
      const isOnTop = await link.evaluate((element) => {
        const { left, top, right, bottom } = element.getBoundingClientRect()
        const points = [[left + 2, top + 2], [right - 2, top + 2], [(left + right) / 2, (top + bottom) / 2], [left + 2, bottom - 2], [right - 2, bottom - 2]]
        return points.every(([x, y]) => element.contains(document.elementFromPoint(x, y)))
      })
      expect.soft(isOnTop, 'Посилання в "Sterylizacja" щось перекриває').toBe(true)
    }
  })
}

test('меню на телефоні працює з клавіатури', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const burger = page.getByRole('button', { name: 'Menu', exact: true })
  const close = page.getByRole('button', { name: 'Zamknij menu' })
  await expect(burger).toHaveAttribute('aria-expanded', 'false')

  await burger.press('Enter')
  await expect(close, 'Enter не відкрив меню').toBeVisible()
  await expect(burger, 'Відкрите меню: aria-expanded').toHaveAttribute('aria-expanded', 'true')

  await page.keyboard.press('Escape')
  await expect(close, 'Escape не закрив меню').toBeHidden()
  await expect(burger, 'Закрите меню: aria-expanded').toHaveAttribute('aria-expanded', 'false')
  await expect(burger, 'Фокус не повернувся на кнопку меню').toBeFocused()
})

for (const width of [375, 1440]) {
  test(`axe на ${width} px: немає серйозних порушень`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    // згорнуті категорії прайсу axe не бачить
    await page.evaluate(() => document.querySelectorAll('details').forEach((details) => (details.open = true)))

    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    const serious = violations
      .filter(({ impact }) => impact === 'serious' || impact === 'critical')
      .map(({ id, help, nodes }) => `${id}: ${help} -> ${nodes.map(({ target }) => target.join(' ')).join(', ')}`)
    expect(serious, 'Порушення доступності').toEqual([])
  })
}
