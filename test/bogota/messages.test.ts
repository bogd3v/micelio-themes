import { describe, it, expect } from 'vitest'
import en from '../../themes/bogota/i18n/en.json'
import es from '../../themes/bogota/i18n/es.json'

interface Messages {
  [key: string]: string | Messages
}

// The category slugs `ThemeIllustration.vue` draws a bird for
const BIRDS = ['privacidad', 'diy', 'ia', 'software', 'linux']

function keys(messages: Messages, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) => typeof value === 'string' ? [`${prefix}${key}`] : keys(value, `${prefix}${key}.`))
}

describe('messages', () => {
  it('gives every category illustration a name and a scientific name, in both locales', () => {
    for (const messages of [en, es]) {
      const illustration: Record<string, unknown> = messages.theme.illustration
      expect(Object.keys(illustration)).toEqual(BIRDS)
      for (const slug of BIRDS) {
        expect(illustration[slug]).toEqual({ name: expect.stringMatching(/\S/), scientific: expect.stringMatching(/\S/) })
      }
    }
  })

  it('declares the same keys in both locales', () => {
    expect(keys(es)).toEqual(keys(en))
  })
})
