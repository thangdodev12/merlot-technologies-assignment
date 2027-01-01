/** A calendar month. `month` is 1–12. Days and time zones play no part in the saving plan. */
export interface YearMonth {
  readonly year: number
  readonly month: number
}

const toIndex = ({ year, month }: YearMonth) => year * 12 + (month - 1)

const fromIndex = (index: number): YearMonth => ({
  year: Math.floor(index / 12),
  month: (((index % 12) + 12) % 12) + 1,
})

export const addMonths = (from: YearMonth, count: number): YearMonth =>
  fromIndex(toIndex(from) + count)

export const nextMonth = (from: YearMonth): YearMonth => addMonths(from, 1)

/** Months from `from` to `to`: `(to.year - from.year) * 12 + (to.month - from.month)`. */
export const monthsBetween = (from: YearMonth, to: YearMonth): number =>
  (to.year - from.year) * 12 + (to.month - from.month)

/** Negative when `a` is before `b`, 0 when equal, positive when after. */
export const compareMonths = (a: YearMonth, b: YearMonth): number => monthsBetween(b, a)

export const monthOf = (date: Date): YearMonth => ({
  year: date.getFullYear(),
  month: date.getMonth() + 1,
})

const monthNameFormat = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' })

/** "October" */
export const formatMonthName = ({ year, month }: YearMonth): string =>
  monthNameFormat.format(new Date(Date.UTC(year, month - 1, 1)))

const shortMonthNameFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })

/** "Oct" */
export const formatShortMonthName = ({ year, month }: YearMonth): string =>
  shortMonthNameFormat.format(new Date(Date.UTC(year, month - 1, 1)))

/** "October 2027" */
export const formatMonthYear = (value: YearMonth): string =>
  `${formatMonthName(value)} ${value.year}`

/** "2027-10", the value of a month form field. */
export const toMonthValue = ({ year, month }: YearMonth): string =>
  `${year}-${String(month).padStart(2, '0')}`
