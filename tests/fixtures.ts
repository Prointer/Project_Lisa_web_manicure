import { test as base, expect } from '@playwright/test'

export { expect }

// Жоден тест не натискає на зовнішнє, тому будь-який запит не на свій сервер - помилка сторінки
export const test = base.extend<{ ownServerOnly: void }>({
  ownServerOnly: [
    async ({ context, baseURL }, provide) => {
      const external: string[] = []
      await context.route('**/*', (route) => {
        const url = route.request().url()
        if (new URL(url).origin === new URL(baseURL!).origin) return route.continue()
        external.push(url)
        return route.abort()
      })
      await provide()
      expect(external, 'Сторінка сама робить запити на чужі сервери').toEqual([])
    },
    { auto: true },
  ],
})
