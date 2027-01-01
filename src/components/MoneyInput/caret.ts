const SEPARATOR = ','

/**
 * Where to put the caret in `formatted` so that it sits after the same number
 * of digits and decimal point it was after before formatting.
 */
export const caretAfterFormat = (formatted: string, charsBefore: number): number => {
  if (charsBefore <= 0) return 0

  let seen = 0
  for (let index = 0; index < formatted.length; index++) {
    if (formatted[index] !== SEPARATOR) seen++
    if (seen === charsBefore) return index + 1
  }

  return formatted.length
}

/** True when `char` is a thousands separator the caret should skip over when deleting. */
export const isSeparator = (char: string | undefined) => char === SEPARATOR
