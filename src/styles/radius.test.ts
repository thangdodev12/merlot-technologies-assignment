import { radius } from './radius'
import { theme } from './theme'

describe('radius', () => {
  it('returns the corner radius from the theme', () => {
    expect(radius('sm')({ theme })).toBe('0.25rem')
    expect(radius('md')({ theme })).toBe('0.5rem')
    expect(radius('full')({ theme })).toBe('9999px')
  })
})
