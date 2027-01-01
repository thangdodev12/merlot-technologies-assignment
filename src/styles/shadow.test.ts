import { shadow } from './shadow'
import { theme } from './theme'

describe('shadow', () => {
  it('returns the box shadow from the theme', () => {
    expect(shadow('level4')({ theme })).toBe('0 1rem 2rem 0 rgba(30, 42, 50, 0.08)')
  })
})
