import type { Page } from '@playwright/test'
import { SERVICE_GROUPS } from '../src/data/services'
import { BOOKING_URL, INSTAGRAM_URL, OPENING_HOURS } from '../src/data/studio'
import { expect, test } from './fixtures'

const PHONE = { width: 375, height: 812 }

// дані NailSalon з розмітки, яку віддає сервер
const readJsonLd = async (page: Page) =>
  JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!) as {
    telephone?: string
    email?: string
    openingHoursSpecification: { dayOfWeek: string | string[]; opens: string; closes: string }[]
  }

const readLinks = (page: Page) =>
  page.locator('a[href]').evaluateAll((links) =>
    (links as HTMLAnchorElement[]).map((link) => ({
      name: (link.getAttribute('aria-label') ?? link.textContent ?? '').trim(),
      href: link.getAttribute('href')!,
      target: link.target,
      rel: link.rel.split(' '),
    })),
  )

test('посилання: запис, Instagram, телефон, пошта, зовнішні', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.goto('/')
  const booking = page.getByRole('link', { name: 'Umów wizytę' })
  await expect(booking.first()).toBeVisible()
  expect(await booking.count(), '"Umów wizytę" має бути в шапці й на першому екрані').toBeGreaterThanOrEqual(2)

  // меню додає свої посилання лише коли відкрите
  await page.getByRole('button', { name: 'Menu', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Zamknij menu' })).toBeVisible()

  const links = await readLinks(page)
  for (const { name, href, target, rel } of links) {
    if (name === 'Umów wizytę') expect.soft(href, `"${name}" веде не на Booksy`).toBe(BOOKING_URL)
    // сторіс (highlights) - окремі підбірки, решта посилань на Instagram веде в профіль
    const isProfile = href.includes('instagram.com') && !href.includes('/stories/highlights/')
    if (/instagram/i.test(name) || isProfile) {
      expect.soft(href, `"${name}": не та адреса Instagram`).toBe(INSTAGRAM_URL)
    }
    if (/^https?:/.test(href)) {
      expect.soft(href, `"${name}": зовнішнє посилання без https`).toMatch(/^https:/)
      if (target === '_blank') {
        expect
          .soft(rel.includes('noopener') || rel.includes('noreferrer'), `"${name}" (${href}): target=_blank без rel noopener`)
          .toBe(true)
      }
    }
  }

  const { telephone, email } = await readJsonLd(page)
  const phones = links.filter(({ href }) => href.startsWith('tel:'))
  expect(phones.length, 'Немає посилання tel:').toBeGreaterThan(0)
  if (telephone) {
    for (const { href } of phones) {
      expect.soft(href, 'tel: не збігається з telephone у JSON-LD').toBe(`tel:${telephone.replace(/\s/g, '')}`)
    }
  }
  if (email) {
    const mails = links.filter(({ href }) => href.startsWith('mailto:'))
    expect(mails.length, 'Немає посилання mailto:').toBeGreaterThan(0)
    for (const { href } of mails) {
      expect.soft(href, 'mailto: не збігається з email у JSON-LD').toBe(`mailto:${email}`)
    }
  }
})

for (const width of [375, 1440]) {
  test(`прайс на ${width} px: назва, час і ціна кожної послуги`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const prices = page.locator('#uslugi')

    for (const group of SERVICE_GROUPS) {
      const heading = prices.getByRole('heading', { name: group.title, exact: true })
      // категорія - найближчий блок, у якому є і заголовок, і список
      const category = heading.locator('xpath=ancestor::*[.//ul][1]')
      // на телефоні категорії згорнуті
      if (!(await category.getByRole('list').isVisible())) await heading.click()
      await expect(category.getByRole('listitem'), `${group.title}: кількість рядків прайсу`).toHaveCount(
        group.items.length,
      )

      for (const { name, time, price } of group.items) {
        const row = category.getByRole('listitem').filter({ has: page.getByText(name, { exact: true }) })
        await expect.soft(row, `${group.title}: немає рядка "${name}"`).toBeVisible()
        if ((await row.count()) !== 1) continue
        await expect.soft(row.getByText(time, { exact: true }), `"${name}": очікується час ${time}`).toBeVisible()
        await expect.soft(row.getByText(price, { exact: true }), `"${name}": очікується ціна ${price}`).toBeVisible()
      }
    }
  })
}

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const WEEK_PL = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota', 'niedziela']
const DASH = /[-–—]/
// так Google позначає вихідний: opens і closes 00:00
const CLOSED = '00:00-00:00'
const padTime = (time: string) => time.trim().padStart(5, '0')

test('години на сторінці збігаються з JSON-LD для всіх 7 днів', async ({ page }) => {
  await page.goto('/')

  const shown: Record<string, string> = {}
  for (const { days, hours } of OPENING_HOURS) {
    const label = page.locator('#kontakt').getByText(days, { exact: true })
    await expect(label.locator('..').getByText(hours, { exact: true }), `На сторінці немає "${days}: ${hours}"`).toBeVisible()

    const [first, last = first] = days.toLowerCase().split(DASH).map((day) => WEEK_PL.indexOf(day.trim()))
    expect(first >= 0 && last >= first, `Незнайомі дні в OPENING_HOURS: "${days}"`).toBe(true)
    for (const day of WEEK.slice(first, last + 1)) {
      shown[day] = hours === 'Nieczynne' ? CLOSED : hours.split(DASH).map(padTime).join('-')
    }
  }

  const marked: Record<string, string> = {}
  for (const { dayOfWeek, opens, closes } of (await readJsonLd(page)).openingHoursSpecification) {
    for (const day of [dayOfWeek].flat()) marked[day] = `${padTime(opens)}-${padTime(closes)}`
  }

  expect(Object.keys(shown).sort(), 'OPENING_HOURS покриває не всі 7 днів').toEqual([...WEEK].sort())
  expect(marked, 'Години в index.html (JSON-LD) не такі, як на сторінці').toEqual(shown)
})
