import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import houseIcon from '../../../../assets/Icon.svg'
import { renderWithTheme } from '../../../../test/render'
import { calculatePlan } from '../../utils'
import { ConfirmModal } from './ConfirmModal'

const goalMonth = { year: 2027, month: 10 }
const plan = calculatePlan(25000, goalMonth, { year: 2026, month: 12 })!

function Harness() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Confirm
      </button>
      <ConfirmModal
        open={open}
        onClose={() => setOpen(false)}
        goalName="Buy a house"
        icon={houseIcon}
        amount={25000}
        goalMonth={goalMonth}
        plan={plan}
      />
    </>
  )
}

const openModal = async () => {
  const user = userEvent.setup()
  renderWithTheme(<Harness />)
  const confirm = screen.getByRole('button', { name: 'Confirm' })
  await user.click(confirm)
  const dialog = screen.getByRole('dialog', { name: 'Your saving goal is set!' })

  return { user, confirm, dialog }
}

describe('ConfirmModal', () => {
  it('is closed until opened', () => {
    renderWithTheme(<Harness />)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the plan that was set', async () => {
    const { dialog } = await openModal()

    const details = within(dialog)
    expect(details.getByText('Buy a house')).toBeInTheDocument()
    expect(details.getByText('$25,000')).toBeInTheDocument()
    expect(details.getByText('October 2027')).toBeInTheDocument()
    expect(details.getByText('10 monthly deposits')).toBeInTheDocument()
    expect(details.getByText('$2,500.00')).toBeInTheDocument()
  })

  it('closes with the Close button and returns focus to the opener', async () => {
    const { user, confirm, dialog } = await openModal()

    await user.click(within(dialog).getByRole('button', { name: 'Close' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(confirm).toHaveFocus()
  })

  it('closes on Escape and returns focus to the opener', async () => {
    const { confirm, dialog } = await openModal()

    // Browsers turn Escape on an open modal dialog into a `cancel` event; jsdom does not.
    fireEvent(dialog, new Event('cancel', { cancelable: true }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(confirm).toHaveFocus()
  })
})
