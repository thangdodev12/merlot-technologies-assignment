import { act, fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithTheme } from '../../test/render'
import { SavingGoalPage } from './SavingGoalPage'

const december2026 = { year: 2026, month: 12 }

const setup = (today = december2026) => {
  const user = userEvent.setup()
  renderWithTheme(<SavingGoalPage today={today} />)

  return {
    user,
    amount: screen.getByRole('textbox', { name: 'Total amount' }),
    reachDate: screen.getByRole('spinbutton', { name: 'Reach goal by' }),
    next: screen.getByRole('button', { name: 'Next month' }),
    confirm: screen.getByRole('button', { name: 'Confirm' }),
    summary: () => screen.queryByRole('region', { name: 'Monthly amount' }),
  }
}

/** Presses "Next month" `times` times. The first press selects the month after today. */
const pressNext = async (user: ReturnType<typeof userEvent.setup>, next: HTMLElement, times: number) => {
  for (let i = 0; i < times; i++) await user.click(next)
}

describe('SavingGoalPage', () => {
  it('shows the title, goal and both inputs', () => {
    setup()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Let's plan your saving goal.")
    expect(screen.getByRole('heading', { name: 'Buy a house' })).toBeInTheDocument()
    expect(screen.getByText('Saving goal')).toBeInTheDocument()
  })

  it('starts empty, without the monthly amount, and with Confirm disabled', () => {
    const { amount, reachDate, confirm, summary } = setup()

    expect(amount).toHaveValue('')
    expect(reachDate).toHaveAttribute('aria-valuetext', 'No month selected')
    expect(summary()).not.toBeInTheDocument()
    expect(confirm).toBeDisabled()
  })

  it('keeps the plan hidden while only one input is filled', async () => {
    const { user, amount, next, confirm, summary } = setup()

    await user.type(amount, '25000')
    expect(summary()).not.toBeInTheDocument()
    expect(confirm).toBeDisabled()

    await user.clear(amount)
    await user.click(next)
    expect(summary()).not.toBeInTheDocument()
    expect(confirm).toBeDisabled()
  })

  it('runs the whole flow: plan, confirmation and back', async () => {
    const { user, amount, reachDate, next, confirm, summary } = setup()

    await user.type(amount, '25000')
    await pressNext(user, next, 10) // January 2027 + 9 months = October 2027
    expect(reachDate).toHaveAttribute('aria-valuetext', 'October 2027')

    const plan = summary()!
    expect(within(plan).getByText('$2,500.00')).toBeInTheDocument()
    expect(plan).toHaveTextContent(
      "You're planning 10 monthly deposits to reach your $25,000 goal by October 2027.",
    )
    expect(confirm).toBeEnabled()

    await user.click(confirm)
    const dialog = screen.getByRole('dialog', { name: 'Your saving goal is set!' })
    expect(within(dialog).getByText('October 2027')).toBeInTheDocument()
    expect(within(dialog).getByText('$2,500.00')).toBeInTheDocument()

    // Escape: browsers fire `cancel` on the open dialog.
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(confirm).toHaveFocus()
  })

  it('recalculates when either input changes', async () => {
    const { user, amount, reachDate, next, summary } = setup()

    await user.type(amount, '12000')
    await pressNext(user, next, 12) // December 2027
    expect(summary()).toHaveTextContent('$1,000.00')

    act(() => reachDate.focus())
    for (let i = 0; i < 12; i++) await user.keyboard('{ArrowRight}') // December 2028
    expect(summary()).toHaveTextContent('$500.00')

    await user.clear(amount)
    await user.type(amount, '6000')
    expect(summary()).toHaveTextContent('$250.00')
  })

  it('hides the plan again when the amount is cleared', async () => {
    const { user, amount, next, confirm, summary } = setup()

    await user.type(amount, '25000')
    await user.click(next)
    expect(summary()).toBeInTheDocument()

    await user.clear(amount)
    expect(summary()).not.toBeInTheDocument()
    expect(confirm).toBeDisabled()
  })

  it('treats an amount of 0 as not filled', async () => {
    const { user, amount, next, summary } = setup()

    await user.type(amount, '0')
    await user.click(next)

    expect(summary()).not.toBeInTheDocument()
  })

  it('reproduces the mockup numbers when today is October 2017', async () => {
    const { user, amount, next, summary } = setup({ year: 2017, month: 10 })

    await user.type(amount, '25000')
    await pressNext(user, next, 48) // November 2017 + 47 months = October 2021

    expect(summary()).toHaveTextContent('$520.83')
    expect(summary()).toHaveTextContent('48 monthly deposits')
    expect(summary()).toHaveTextContent('October 2021.')
  })
})
