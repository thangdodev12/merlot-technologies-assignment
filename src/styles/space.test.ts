import { space } from './space'
import { theme } from './theme'

describe('space', () => {
  it('maps scale names to rem values from the theme', () => {
    expect(space('lg')({ theme })).toBe('1.5rem')
    expect(space('xl', 'lg', '2xl')({ theme })).toBe('2rem 1.5rem 2.5rem')
  })

  it('keeps 0 and auto', () => {
    expect(space(0, 'auto', 'sm')({ theme })).toBe('0 auto 1rem')
  })

  it('grows from the smallest to the largest step', () => {
    const sizes = Object.values(theme.space).map((value) => Number.parseFloat(value))
    expect(sizes).toEqual([...sizes].sort((a, b) => a - b))
  })
})
