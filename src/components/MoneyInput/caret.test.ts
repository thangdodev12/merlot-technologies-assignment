import { caretAfterFormat } from './caret'

describe('caretAfterFormat', () => {
  it.each([
    { formatted: '12,934', charsBefore: 3, expected: 4, case: 'skips a separator before the caret' },
    { formatted: '12,934', charsBefore: 2, expected: 2, case: 'stays before a separator' },
    { formatted: '1,234,567', charsBefore: 7, expected: 9, case: 'end of a long value' },
    { formatted: '3,500.45', charsBefore: 5, expected: 6, case: 'decimal point counts as a character' },
    { formatted: '123', charsBefore: 0, expected: 0, case: 'start of the value' },
    { formatted: '123', charsBefore: 10, expected: 3, case: 'past the end clamps to the end' },
  ])('$case', ({ formatted, charsBefore, expected }) => {
    expect(caretAfterFormat(formatted, charsBefore)).toBe(expected)
  })
})
