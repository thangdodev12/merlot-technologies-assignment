import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import arrowLeft from '../../assets/arrow-left.svg'
import arrowRight from '../../assets/arrow-right.svg'
import { compareMonths, formatMonthYear, formatShortMonthName, type YearMonth } from '../../utils'
import { ArrowButton } from './MonthInput.styles'
import { MonthButton, MonthGrid, Panel, YearLabel, YearRow } from './MonthPicker.styles'

export interface MonthPickerProps {
  /** Selected month, or `null` when none is selected yet. */
  value: YearMonth | null
  /** Earliest month that can be selected. */
  min: YearMonth
  onSelect: (value: YearMonth) => void
  /** Called on Escape. */
  onClose: () => void
}

const MONTHS = Array.from({ length: 12 }, (_, index) => index + 1)

/** Panel with a year switcher and the twelve months of that year. Months before `min` are disabled. */
export const MonthPicker = memo(({ value, min, onSelect, onClose }: MonthPickerProps) => {
  const [year, setYear] = useState(() => (value ?? min).year)
  const gridRef = useRef<HTMLDivElement>(null)

  const canGoBack = useMemo(() => year > min.year, [year, min])

  const months = useMemo(
    () =>
      MONTHS.map((month) => {
        const option = { year, month }

        return {
          option,
          label: formatShortMonthName(option),
          fullLabel: formatMonthYear(option),
          disabled: compareMonths(option, min) < 0,
          selected: value !== null && compareMonths(option, value) === 0,
        }
      }),
    [year, min, value],
  )

  // "Previous year" uses aria-disabled rather than disabled, so it keeps focus when it reaches the earliest year.
  // On open, focus the selected month, or the first month that can be picked.
  useEffect(() => {
    const grid = gridRef.current
    const target =
      grid?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]') ??
      grid?.querySelector<HTMLButtonElement>('button:not(:disabled)')
    target?.focus()
  }, [])

  const goToPreviousYear = useCallback(() => {
    if (canGoBack) setYear((current) => current - 1)
  }, [canGoBack])

  const goToNextYear = useCallback(() => setYear((current) => current + 1), [])

  const handleMonthClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => onSelect({ year, month: Number(event.currentTarget.dataset.month) }),
    [year, onSelect],
  )

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      }
    },
    [onClose],
  )

  return (
    <Panel role="dialog" aria-label="Choose month" onKeyDown={handleKeyDown}>
      <YearRow>
        <ArrowButton type="button" aria-label="Previous year" aria-disabled={!canGoBack} onClick={goToPreviousYear}>
          <img src={arrowLeft} alt="" width={24} height={24} />
        </ArrowButton>
        <YearLabel aria-live="polite">{year}</YearLabel>
        <ArrowButton type="button" aria-label="Next year" onClick={goToNextYear}>
          <img src={arrowRight} alt="" width={24} height={24} />
        </ArrowButton>
      </YearRow>

      <MonthGrid ref={gridRef}>
        {months.map(({ option, label, fullLabel, disabled, selected }) => (
          <MonthButton
            key={option.month}
            type="button"
            aria-label={fullLabel}
            aria-pressed={selected}
            disabled={disabled}
            data-month={option.month}
            onClick={handleMonthClick}
          >
            {label}
          </MonthButton>
        ))}
      </MonthGrid>
    </Panel>
  )
})

MonthPicker.displayName = 'MonthPicker'
