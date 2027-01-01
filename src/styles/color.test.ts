import { color } from './color'
import { theme } from './theme'

describe('color', () => {
  it('returns the colour from the theme', () => {
    expect(color('brandPrimary')({ theme })).toBe('#1B31A8')
    expect(color('white')({ theme })).toBe('#FFFFFF')
  })
})
