import { defineConfig } from '@playwright/test'

// Перевіряється зібраний сайт (dist) через vite preview; спершу потрібен build
const URL = 'http://127.0.0.1:4329'

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  retries: 0,
  reporter: 'list',
  expect: { timeout: 3000 },
  use: {
    baseURL: URL,
    // встановлений Chrome: браузери Playwright не завантажуємо
    channel: 'chrome',
    viewport: { width: 1440, height: 900 },
    // без анімацій і самогортання відгуків, щоб виміри не залежали від моменту
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4329 --strictPort',
    url: URL,
    reuseExistingServer: false,
  },
})
