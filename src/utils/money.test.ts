import {
  formatAmountInput,
  formatCurrency,
  formatGoalAmount,
  parseAmount,
  sanitizeAmountInput,
} from './money'

describe('sanitizeAmountInput', () => {
  it.each([
    ['12a3', '123', 'drops letters'],
    ['10.456', '10.45', 'keeps at most 2 decimals'],
    ['1.2.3', '1.23', 'keeps only the first decimal point'],
    ['$3,500.45', '3500.45', 'cleans pasted money'],
    ['-50', '50', 'drops the minus sign'],
    ['1e5', '15', 'drops exponent notation'],
    ['007', '7', 'trims leading zeros'],
    ['000', '0', 'keeps a single zero'],
    ['0.5', '0.5', 'keeps the zero before a decimal point'],
    ['.5', '0.5', 'adds a zero before a leading decimal point'],
    ['10.', '10.', 'keeps a trailing decimal point while typing'],
    ['10.0', '10.0', 'keeps a trailing zero decimal while typing'],
    ['', '', 'keeps an empty value'],
    ['abc', '', 'empties a value with no digits'],
  ])('%s -> %s (%s)', (raw, expected) => {
    expect(sanitizeAmountInput(raw)).toBe(expected)
  })
})

describe('formatAmountInput', () => {
  it.each([
    ['3500.45', '3,500.45'],
    ['1234567', '1,234,567'],
    ['25000', '25,000'],
    ['999', '999'],
    ['1000.', '1,000.'],
    ['0.5', '0.5'],
    ['', ''],
  ])('%s -> %s', (clean, expected) => {
    expect(formatAmountInput(clean)).toBe(expected)
  })
})

describe('parseAmount', () => {
  it.each([
    ['3500.45', 3500.45],
    ['10.', 10],
    ['0', 0],
    ['', 0],
  ])('%s -> %d', (clean, expected) => {
    expect(parseAmount(clean)).toBe(expected)
  })
})

describe('formatCurrency', () => {
  it.each([
    [25000 / 48, '$520.83'],
    [1000, '$1,000.00'],
    [0.005, '$0.01'],
    [1234567.891, '$1,234,567.89'],
  ])('%d -> %s', (value, expected) => {
    expect(formatCurrency(value)).toBe(expected)
  })
})

describe('formatGoalAmount', () => {
  it.each([
    [25000, '$25,000'],
    [500.5, '$500.50'],
    [3500.45, '$3,500.45'],
  ])('%d -> %s', (value, expected) => {
    expect(formatGoalAmount(value)).toBe(expected)
  })
})
