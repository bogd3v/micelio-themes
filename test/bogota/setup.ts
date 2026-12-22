import { beforeEach } from 'vitest'
import { compileMessages } from '../../../modules/theme/install/messages'
import en from '../../themes/bogota/i18n/en.json'
import es from '../../themes/bogota/i18n/es.json'

// The server provides the theme's data and messages to every page; the test app has no server, so each test starts with those of `bogota`.
beforeEach(() => {
  const { $i18n, payload } = useNuxtApp()
  // `useSite()` (`ThemeMark.vue`) throws without the theme data; of it, only `images` is read, and no test asserts a favicon.
  // The key is the core's `useState('myc-theme-data')`
  payload.state['$smyc-theme-data'] = { images: {} }
  // Compiled as the store holds them: the test app, like the build, has no message compiler
  $i18n.mergeLocaleMessage('en', compileMessages(en))
  $i18n.mergeLocaleMessage('es', compileMessages(es))
})
