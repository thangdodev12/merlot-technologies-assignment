import { memo, useCallback, useEffect, useId, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import arrowLeft from '../../assets/arrow-left.svg'
import arrowRight from '../../assets/arrow-right.svg'
import {
  addMonths,
  compareMonths,
  formatMonthName,
  formatMonthYear,
  monthsBetween,
  toMonthValue,
  type YearMonth,
} from '../../utils'
import { FieldLabel } from '../Field.styles'
import { ArrowButton, Box, MonthName, Root, Spinner, Year } from './MonthInput.styles'
import { MonthPicker } from './MonthPicker'

export interface MonthInputProps {
  label: string
  /** Selected month, or `null` when none is selected yet. */
  value: YearMonth | null
  /** Earliest month that can be selected. */
  min: YearMonth
  onChange: (value: YearMonth) => void
  name?: string
}

/**
 * Month field that steps one month at a time with its arrow buttons,
 * or with the Left and Right arrow keys while focused. Clicking the month,
 * or pressing Enter, Space or Down, opens a panel to pick any month and year.
 * Never goes before `min`.
 */
export const MonthInput = memo(({ label, value, min, onChange, name = 'reachDate' }: MonthInputProps) => {
  const labelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const spinnerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const canGoBack = useMemo(() => value !== null && compareMonths(value, min) > 0, [value, min])

  /** What the field shows and announces: the selected month, or placeholders when empty. */
  const display = useMemo(
    () =>
      value === null
        ? {
            monthName: 'Month',
            year: 'Year',
            valueText: 'No month selected',
            valueNow: undefined,
            fieldValue: '',
          }
        : {
            monthName: formatMonthName(value),
            year: String(value.year),
            valueText: formatMonthYear(value),
            valueNow: monthsBetween(min, value),
            fieldValue: toMonthValue(value),
          },
    [value, min],
  )

  const goBack = useCallback(() => {
    if (canGoBack && value !== null) onChange(addMonths(value, -1))
  }, [canGoBack, value, onChange])

  const goForward = useCallback(() => {
    onChange(value === null ? min : addMonths(value, 1))
  }, [value, min, onChange])

  const openPicker = useCallback(() => setIsOpen(true), [])

  const togglePicker = useCallback(() => setIsOpen((open) => !open), [])

  /** Closes the panel and puts focus back on the month. */
  const closePicker = useCallback(() => {
    setIsOpen(false)
    spinnerRef.current?.focus()
  }, [])

  const selectMonth = useCallback(
    (month: YearMonth) => {
      onChange(month)
      closePicker()
    },
    [onChange, closePicker],
  )

  // Close when the user clicks anywhere outside the field.
  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  // Close when focus moves out of the field, for example with Tab.
  const handleBlur = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }, [])

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
        event.preventDefault()
        openPicker()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goBack()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goForward()
      }
    },
    [goBack, goForward, openPicker],
  )

  const isEmpty = value === null

  return (
    <Root ref={rootRef} onBlur={handleBlur}>
      <FieldLabel as="span" id={labelId}>
        {label}
      </FieldLabel>
      <Box>
        <ArrowButton
          type="button"
          tabIndex={-1}
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={goBack}
        >
          <img src={arrowLeft} alt="" width={24} height={24} />
        </ArrowButton>

        <Spinner
          ref={spinnerRef}
          role="spinbutton"
          tabIndex={0}
          aria-labelledby={labelId}
          aria-valuemin={0}
          aria-valuenow={display.valueNow}
          aria-valuetext={display.valueText}
          onKeyDown={handleKeyDown}
          onClick={togglePicker}
        >
          <MonthName $placeholder={isEmpty} aria-hidden>
            {display.monthName}
          </MonthName>
          <Year $placeholder={isEmpty} aria-hidden>
            {display.year}
          </Year>
        </Spinner>

        <ArrowButton type="button" tabIndex={-1} aria-label="Next month" onClick={goForward}>
          <img src={arrowRight} alt="" width={24} height={24} />
        </ArrowButton>
      </Box>
      {isOpen && <MonthPicker value={value} min={min} onSelect={selectMonth} onClose={closePicker} />}
      <input type="hidden" name={name} value={display.fieldValue} />
    </Root>
  )
})

MonthInput.displayName = 'MonthInput'
