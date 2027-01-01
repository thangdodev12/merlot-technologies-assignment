import { memo, useCallback, useId, useMemo, type ChangeEvent, type KeyboardEvent } from 'react'
import dollarIcon from '../../assets/dollar-sign.svg'
import { formatAmountInput, sanitizeAmountInput } from '../../utils'
import { FieldLabel } from '../Field.styles'
import { caretAfterFormat, isSeparator } from './caret'
import { Box, Input } from './MoneyInput.styles'

export interface MoneyInputProps {
  label: string
  /** Cleaned amount without separators, e.g. "3500.45". Empty when nothing is entered. */
  value: string
  onChange: (value: string) => void
  name?: string
  placeholder?: string
}

/** Money field that accepts digits and up to 2 decimals and shows thousands separators. */
export const MoneyInput = memo(({
  label,
  value,
  onChange,
  name = 'amount',
  placeholder = '0',
}: MoneyInputProps) => {
  const id = useId()
  const formattedValue = useMemo(() => formatAmountInput(value), [value])

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.target
      const caret = input.selectionStart ?? input.value.length

      const clean = sanitizeAmountInput(input.value)
      const formatted = formatAmountInput(clean)
      const charsBeforeCaret = sanitizeAmountInput(input.value.slice(0, caret)).length

      // Write the formatted text and caret now, so the caret does not jump to the end
      // when React re-renders with the same text, or when nothing valid was typed.
      input.value = formatted
      const nextCaret = caretAfterFormat(formatted, charsBeforeCaret)
      input.setSelectionRange(nextCaret, nextCaret)

      if (clean !== value) onChange(clean)
    },
    [value, onChange],
  )

  // Deleting right next to a separator removes the digit beyond it instead,
  // otherwise reformatting would put the separator straight back.
  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const { selectionStart: start, selectionEnd: end } = input
    if (start === null || start !== end) return

    if (event.key === 'Backspace' && isSeparator(input.value[start - 1])) {
      input.setSelectionRange(start - 1, start - 1)
    } else if (event.key === 'Delete' && isSeparator(input.value[start])) {
      input.setSelectionRange(start + 1, start + 1)
    }
  }, [])

  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Box>
        <img src={dollarIcon} alt="" width={24} height={24} />
        <Input
          id={id}
          name={name}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={placeholder}
          value={formattedValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
      </Box>
    </div>
  )
})

MoneyInput.displayName = 'MoneyInput'
