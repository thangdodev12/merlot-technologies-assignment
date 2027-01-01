const MAX_DECIMALS = 2

/**
 * Cleans what the user typed or pasted into the amount field.
 * Keeps digits and the first decimal point, drops digits past 2 decimals,
 * and trims leading zeros. Returns an unformatted string such as "3500.45" or "10.".
 */
export const sanitizeAmountInput = (raw: string): string => {
  const kept = raw.replace(/[^\d.]/g, '')
  const dotIndex = kept.indexOf('.')

  const integerDigits = dotIndex === -1 ? kept : kept.slice(0, dotIndex)
  const integer = integerDigits.replace(/^0+(?=\d)/, '')

  if (dotIndex === -1) return integer

  const decimals = kept
    .slice(dotIndex + 1)
    .replace(/\./g, '')
    .slice(0, MAX_DECIMALS)

  return `${integer || '0'}.${decimals}`
}

const groupThousands = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

/** Adds thousands separators to a cleaned amount: "3500.45" -> "3,500.45". */
export const formatAmountInput = (clean: string): string => {
  const [integer, decimals] = clean.split('.')
  const grouped = groupThousands(integer)

  return decimals === undefined ? grouped : `${grouped}.${decimals}`
}

/** The numeric value of a cleaned amount. Empty means 0. */
export const parseAmount = (clean: string): number => {
  const value = Number.parseFloat(clean)

  return Number.isFinite(value) ? value : 0
}

const currencyFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const wholeCurrencyFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

/** Always 2 decimals, rounded to the nearest cent: 520.8333 -> "$520.83". */
export const formatCurrency = (value: number): string => currencyFormat.format(value)

/** No decimals for whole amounts, 2 otherwise: 25000 -> "$25,000", 500.5 -> "$500.50". */
export const formatGoalAmount = (value: number): string =>
  Number.isInteger(value) ? wholeCurrencyFormat.format(value) : currencyFormat.format(value)
