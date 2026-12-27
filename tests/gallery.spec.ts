import AxeBuilder from '@axe-core/playwright'
import { BOOKING_URL } from '../src/data/studio'
import { expect, test } from './fixtures'

for (const width of [375, 1440]) {
  test(`фото на ${width} px відкривається у вікні, гортається й закривається`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/')
    const card = page.locator('#prace').getByRole('listitem').first().getByRole('button')
    await card.click()

    const dialog = page.getByRole('dialog', { name: 'Zdjęcia prac' })
    const counter = dialog.getByText(/^\d+ \/ \d+$/)
    await expect(dialog, 'Вікно з фото не відкрилось').toBeVisible()
    const total = Number((await counter.innerText()).split('/')[1])
    await expect(counter).toHaveText(`1 / ${total}`)

    const photo = dialog.getByRole('img')
    await expect(photo, 'Фото у вікні не завантажилось').not.toHaveJSProperty('naturalWidth', 0)
    await expect(photo, 'Фото не вміщається у вікно').toBeInViewport({ ratio: 1 })
    await expect(dialog.getByRole('link', { name: 'Umów wizytę' })).toHaveAttribute('href', BOOKING_URL)
    const { violations } = await new AxeBuilder({ page }).include('dialog').withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(violations.map(({ id, help }) => `${id}: ${help}`), 'Доступність вікна з фото').toEqual([])

    await dialog.getByRole('button', { name: 'Następne zdjęcie' }).click()
    await expect(counter, 'Кнопка "далі" не гортає').toHaveText(`2 / ${total}`)
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await expect(counter, 'Стрілки не гортають по колу').toHaveText(`${total} / ${total}`)

    const scroll = await page.evaluate(() => window.scrollY)
    await page.keyboard.press('Escape')
    await expect(dialog, 'Escape не закрив вікно').toBeHidden()
    await expect(card, 'Фокус не повернувся на картку').toBeFocused()
    expect(await page.evaluate(() => window.scrollY), 'Після закриття сторінка стрибнула').toBe(scroll)
  })

  test(`меню на ${width} px веде до початку кожного розділу`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/')
    const burger = page.getByRole('button', { name: 'Menu', exact: true })
    const isPhone = await burger.isVisible()
    const header = page.getByRole('banner')
    const targets = await page.locator('section[id], footer[id]').evaluateAll((items) => items.map(({ id }) => id))

    for (const id of targets) {
      if (isPhone) await burger.click()
      const link = page.locator(`a[href="#${id}"]:visible`).first()
      if ((await link.count()) === 0) {
        if (isPhone) await page.keyboard.press('Escape')
        continue
      }
      await link.click()
      const headerBottom = (await header.boundingBox())!.height
      // останній розділ може не дотягнутись до верху, тоді сторінка прокручена до кінця
      await expect
        .poll(
          () =>
            page.evaluate((target) => {
              const isEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1
              const top = document.getElementById(target)!.getBoundingClientRect().top
              return isEnd ? 'кінець сторінки' : Math.round(top)
            }, id).then((top) => typeof top === 'string' || Math.abs(top - headerBottom) <= 16),
          { message: `Меню не доводить до розділу #${id}` },
        )
        .toBe(true)
    }
  })
}
