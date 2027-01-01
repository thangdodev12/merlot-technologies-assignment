import { typography } from './typography'

/** css`` returns nested arrays of strings; flatten them into one CSS string. */
const toCss = (rules: unknown): string =>
  Array.isArray(rules) ? rules.map(toCss).join('') : typeof rules === 'string' ? rules : ''

const normalize = (cssText: string) => cssText.replace(/\s+/g, ' ')

describe('typography', () => {
  it('uses the mobile size by default and the desktop size from md', () => {
    const cssText = normalize(toCss(typography('headingSmall')))

    expect(cssText).toContain('font-size: 1.25rem;')
    expect(cssText).toContain('@media (min-width: 48rem) { font-size: 1.5rem; }')
    expect(cssText).toContain("font-family: 'Rubik'")
    expect(cssText).toContain('font-weight: 500;')
  })

  it('adds no media query when both sizes are the same', () => {
    const cssText = toCss(typography('caption'))

    expect(cssText).toContain('font-size: 0.75rem;')
    expect(cssText).not.toContain('@media')
  })
})
