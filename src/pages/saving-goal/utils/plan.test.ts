import { formatCurrency, type YearMonth } from '../../../utils'
import { calculatePlan } from './plan'

const ym = (year: number, month: number): YearMonth => ({ year, month })
const december2026 = ym(2026, 12)

describe('calculatePlan', () => {
  it('reproduces the mockup: $25,000 over October 2017 -> October 2021', () => {
    const plan = calculatePlan(25000, ym(2021, 10), ym(2017, 10))

    expect(plan?.deposits).toBe(48)
    expect(formatCurrency(plan!.monthlyAmount)).toBe('$520.83')
  })

  it('divides the total by the number of months', () => {
    expect(calculatePlan(12000, ym(2027, 12), december2026)).toEqual({
      deposits: 12,
      monthlyAmount: 1000,
    })
    expect(calculatePlan(12000, ym(2028, 12), december2026)).toEqual({
      deposits: 24,
      monthlyAmount: 500,
    })
  })

  it('counts next month as a single deposit', () => {
    expect(calculatePlan(500.5, ym(2027, 1), december2026)).toEqual({
      deposits: 1,
      monthlyAmount: 500.5,
    })
  })

  it('keeps full precision so rounding happens once, at display', () => {
    const plan = calculatePlan(100, ym(2027, 3), december2026)

    expect(plan?.monthlyAmount).toBeCloseTo(33.3333, 4)
    expect(formatCurrency(plan!.monthlyAmount)).toBe('$33.33')
  })

  it.each([
    { amount: 0, goal: ym(2027, 12), case: 'amount is 0' },
    { amount: 25000, goal: null, case: 'no month is selected' },
    { amount: 25000, goal: december2026, case: 'goal is the current month' },
    { amount: 25000, goal: ym(2026, 6), case: 'goal is in the past' },
    { amount: Number.NaN, goal: ym(2027, 12), case: 'amount is not a number' },
  ])('returns null when the $case', ({ amount, goal }) => {
    expect(calculatePlan(amount, goal, december2026)).toBeNull()
  })
})
