import { formatDeposits } from './copy'

describe('formatDeposits', () => {
  it('uses the singular for one deposit', () => {
    expect(formatDeposits(1)).toBe('1 monthly deposit')
  })

  it('uses the plural otherwise', () => {
    expect(formatDeposits(10)).toBe('10 monthly deposits')
  })
})
