import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ThemeIllustration from '../../themes/bogota/slots/ThemeIllustration.vue'

// The slugs of BogDev's categories, which the theme `bogota` draws birds for (ADR 0016 of the core, section 8)
const BIRDS = ['privacidad', 'diy', 'ia', 'software', 'linux']

describe('ThemeIllustration', () => {
  it('draws a distinct bird for each slug it knows, in the color it is given', async () => {
    const drawings = new Set<string>()
    for (const category of BIRDS) {
      const wrapper = await mountSuspended(ThemeIllustration, { props: { category, color: 'var(--category-3)', size: 160 } })
      const svg = wrapper.get('svg')
      expect(svg.attributes('aria-hidden')).toBe('true')
      expect(svg.attributes('width')).toBe('160')
      expect(svg.attributes('height')).toBe('120')
      expect(svg.attributes('style')).toContain('color: var(--category-3)')
      expect(svg.findAll('path').length).toBeGreaterThan(3)
      drawings.add(svg.html())
    }
    expect(drawings.size).toBe(5)
  })

  it('draws nothing for a slug the theme does not know, not an empty box', async () => {
    const wrapper = await mountSuspended(ThemeIllustration, { props: { category: 'garden', color: 'var(--category-1)' } })
    expect(wrapper.find('svg').exists()).toBe(false)
    expect(wrapper.element.nodeType).toBe(8)
    expect(wrapper.html()).not.toContain('--category-0')
  })
})
