import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'viki-moe',
    compatibilityDate: '2026-12-25',
    assets: {
      notFoundHandling: '404-page',
    },
  },
})
