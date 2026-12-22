// The tests of the slots of `bogota`. They run inside a checkout of the core at the pinned release, with this repository copied to
// `theme-source/` (never linked): Node finds the core's node_modules from there. From the root of that checkout:
//   npx vitest run -c theme-source/test/bogota/vitest.config.ts
import { fileURLToPath } from 'node:url'
import { defineVitestConfig } from '@nuxt/test-utils/config'

// Before Nuxt loads: the core's theme module reads them to compile the slots of this repository's `bogota`
process.env.NUXT_PUBLIC_THEME = 'bogota'
process.env.MICELIO_ADMISSION = 'true'
process.env.MICELIO_THEME_DIRS = fileURLToPath(new URL('../../themes/bogota', import.meta.url))

export default defineVitestConfig({
  test: {
    // Only the tests of this folder, not those of the core around it
    dir: fileURLToPath(new URL('.', import.meta.url)),
    include: ['**/*.test.ts'],
    environment: 'nuxt',
    setupFiles: [fileURLToPath(new URL('./setup.ts', import.meta.url))],
    environmentOptions: {
      nuxt: {
        domEnvironment: 'happy-dom',
      },
    },
  },
})
