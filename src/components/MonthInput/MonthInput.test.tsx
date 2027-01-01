import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { renderWithTheme } from '../../test/render'
import type { YearMonth } from '../../utils'
import { MonthInput } from './MonthInput'

// Today is December 2026, so the earliest selectable month is January 2027.
const january2027: YearMonth = { year: 2027, month: 1 }

function Harness({ initial = null }: { initial?: YearMonth | null }) {
  const [value, setValue] = useState<YearMonth | null>(initial)

  return <MonthInput label="Reach goal by" value={value} min={january2027} onChange={setValue} />
}

const setup = (initial?: YearMonth | null) => {
  const user = userEvent.setup()
  const { container } = renderWithTheme(<Harness initial={initial} />)

  return {
    user,
    spinbutton: screen.getByRole('spinbutton', { name: 'Reach goal by' }),
    previous: screen.getByRole('button', { name: 'Previous month' }),
    next: screen.getByRole('button', { name: 'Next month' }),
    hiddenInput: () => container.querySelector<HTMLInputElement>('input[name="reachDate"]'),
  }
}

describe('MonthInput', () => {
  it('starts with no month selected and a placeholder', () => {
    const { spinbutton, previous, hiddenInput } = setup()

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'No month selected')
    expect(spinbutton).toHaveTextContent('MonthYear')
    expect(previous).toBeDisabled()
    expect(hiddenInput()).toHaveValue('')
  })

  it('selects the month after today on the first "Next month" press', async () => {
    const { user, spinbutton, next, hiddenInput } = setup()

    await user.click(next)

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'January 2027')
    expect(spinbutton).toHaveTextContent('January2027')
    expect(hiddenInput()).toHaveValue('2027-01')
  })

  it('steps forward across a year', async () => {
    const { user, spinbutton, next } = setup({ year: 2027, month: 12 })

    await user.click(next)

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'January 2028')
  })

  it('steps back one month', async () => {
    const { user, spinbutton, previous } = setup({ year: 2027, month: 10 })

    await user.click(previous)

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'September 2027')
  })

  it('cannot go before the earliest month', async () => {
    const { user, spinbutton, previous } = setup(january2027)

    expect(previous).toBeDisabled()
    await user.click(previous)

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'January 2027')
  })

  it('moves forward with the Right arrow key when focused', async () => {
    const { user, spinbutton } = setup({ year: 2027, month: 10 })

    await user.tab()
    expect(spinbutton).toHaveFocus()
    await user.keyboard('{ArrowRight}')

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'November 2027')
  })

  it('moves back with the Left arrow key, but not before the earliest month', async () => {
    const { user, spinbutton } = setup({ year: 2027, month: 2 })

    await user.tab()
    await user.keyboard('{ArrowLeft}')
    expect(spinbutton).toHaveAttribute('aria-valuetext', 'January 2027')

    await user.keyboard('{ArrowLeft}')
    expect(spinbutton).toHaveAttribute('aria-valuetext', 'January 2027')
  })

  it('selects the earliest month with the Right arrow key when empty', async () => {
    const { user, spinbutton } = setup()

    await user.tab()
    expect(spinbutton).toHaveFocus()
    await user.keyboard('{ArrowRight}')

    expect(spinbutton).toHaveAttribute('aria-valuetext', 'January 2027')
  })

  it('reports how many months past the earliest month are selected', () => {
    const { spinbutton } = setup({ year: 2027, month: 10 })

    expect(spinbutton).toHaveAttribute('aria-valuenow', '9')
    expect(spinbutton).toHaveAttribute('aria-valuemin', '0')
  })

  describe('month panel', () => {
    it('opens when the month is clicked and focuses the selected month', async () => {
      const { user, spinbutton } = setup({ year: 2027, month: 10 })

      await user.click(spinbutton)

      expect(screen.getByRole('dialog', { name: 'Choose month' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'October 2027' })).toHaveFocus()
      expect(screen.getByRole('button', { name: 'October 2027' })).toHaveAttribute('aria-pressed', 'true')
    })

    it('focuses the earliest month when nothing is selected', async () => {
      const { user, spinbutton } = setup()

      await user.click(spinbutton)

      expect(screen.getByRole('button', { name: 'January 2027' })).toHaveFocus()
    })

    it('selects a month, closes and returns focus to the field', async () => {
      const { user, spinbutton, hiddenInput } = setup()

      await user.click(spinbutton)
      await user.click(screen.getByRole('button', { name: 'Next year' }))
      await user.click(screen.getByRole('button', { name: 'March 2028' }))

      expect(spinbutton).toHaveAttribute('aria-valuetext', 'March 2028')
      expect(hiddenInput()).toHaveValue('2028-03')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(spinbutton).toHaveFocus()
    })

    it('disables months before the earliest month and years before its year', async () => {
      const { user, spinbutton } = setup({ year: 2028, month: 5 })

      await user.click(spinbutton)
      await user.click(screen.getByRole('button', { name: 'Previous year' }))

      expect(screen.getByText('2027')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'January 2027' })).toBeEnabled()
      expect(screen.getByRole('button', { name: 'Previous year' })).toHaveAttribute('aria-disabled', 'true')

      await user.click(screen.getByRole('button', { name: 'Previous year' }))
      expect(screen.getByText('2027')).toBeInTheDocument()
    })

    it('opens with Enter and closes with Escape without changing the month', async () => {
      const { user, spinbutton } = setup({ year: 2027, month: 10 })

      await user.tab()
      await user.keyboard('{Enter}')
      expect(screen.getByRole('dialog')).toBeInTheDocument()

      await user.keyboard('{ArrowRight}{Escape}')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(spinbutton).toHaveFocus()
      expect(spinbutton).toHaveAttribute('aria-valuetext', 'October 2027')
    })

    it('closes on a click outside', async () => {
      const { user, spinbutton } = setup()

      await user.click(spinbutton)
      await user.click(document.body)

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })
})
