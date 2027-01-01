import {
  addMonths,
  compareMonths,
  formatMonthName,
  formatShortMonthName,
  formatMonthYear,
  monthOf,
  monthsBetween,
  nextMonth,
  toMonthValue,
  type YearMonth,
} from './month'

const ym = (year: number, month: number): YearMonth => ({ year, month })

describe('monthsBetween', () => {
  it.each([
    { from: ym(2026, 12), to: ym(2027, 12), expected: 12, case: 'one year ahead' },
    { from: ym(2026, 12), to: ym(2027, 1), expected: 1, case: 'next month across a year' },
    { from: ym(2017, 10), to: ym(2021, 10), expected: 48, case: 'the mockup example' },
    { from: ym(2027, 3), to: ym(2027, 10), expected: 7, case: 'same year' },
    { from: ym(2027, 10), to: ym(2028, 2), expected: 4, case: 'later month number is smaller' },
    { from: ym(2026, 12), to: ym(2026, 12), expected: 0, case: 'same month' },
    { from: ym(2026, 12), to: ym(2026, 11), expected: -1, case: 'past month' },
  ])('$case: $expected', ({ from, to, expected }) => {
    expect(monthsBetween(from, to)).toBe(expected)
  })
})

describe('addMonths', () => {
  it.each([
    { from: ym(2026, 12), count: 1, expected: ym(2027, 1) },
    { from: ym(2027, 1), count: -1, expected: ym(2026, 12) },
    { from: ym(2027, 10), count: 15, expected: ym(2029, 1) },
    { from: ym(2027, 10), count: -22, expected: ym(2025, 12) },
    { from: ym(2027, 10), count: 0, expected: ym(2027, 10) },
  ])('$from.year-$from.month + $count = $expected.year-$expected.month', ({ from, count, expected }) => {
    expect(addMonths(from, count)).toEqual(expected)
  })

  it('is the inverse of monthsBetween', () => {
    const start = ym(2026, 12)
    for (let count = -30; count <= 30; count++) {
      expect(monthsBetween(start, addMonths(start, count))).toBe(count)
    }
  })
})

describe('nextMonth', () => {
  it('wraps December into January of the next year', () => {
    expect(nextMonth(ym(2026, 12))).toEqual(ym(2027, 1))
  })
})

describe('compareMonths', () => {
  it('orders months', () => {
    expect(compareMonths(ym(2027, 1), ym(2026, 12))).toBeGreaterThan(0)
    expect(compareMonths(ym(2026, 12), ym(2027, 1))).toBeLessThan(0)
    expect(compareMonths(ym(2027, 1), ym(2027, 1))).toBe(0)
  })
})

describe('monthOf', () => {
  it('takes the local year and month of a date', () => {
    expect(monthOf(new Date(2026, 11, 31, 23, 59))).toEqual(ym(2026, 12))
    expect(monthOf(new Date(2027, 0, 1, 0, 0))).toEqual(ym(2027, 1))
  })
})

describe('formatting', () => {
  it('names the month in English', () => {
    expect(formatMonthName(ym(2027, 10))).toBe('October')
    expect(formatMonthName(ym(2027, 1))).toBe('January')
  })

  it('shortens the month name', () => {
    expect(formatShortMonthName(ym(2027, 10))).toBe('Oct')
    expect(formatShortMonthName(ym(2027, 5))).toBe('May')
  })

  it('formats month and year', () => {
    expect(formatMonthYear(ym(2027, 10))).toBe('October 2027')
  })

  it('formats a month field value', () => {
    expect(toMonthValue(ym(2027, 3))).toBe('2027-03')
    expect(toMonthValue(ym(2027, 12))).toBe('2027-12')
  })
})
