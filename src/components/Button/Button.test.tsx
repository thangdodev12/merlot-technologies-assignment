import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithTheme } from '../../test/render'
import { Button } from './Button'

describe('Button', () => {
  it('calls onClick when enabled', async () => {
    const onClick = vi.fn()
    renderWithTheme(<Button onClick={onClick}>Confirm</Button>)

    await userEvent.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn()
    renderWithTheme(
      <Button onClick={onClick} disabled>
        Confirm
      </Button>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(onClick).not.toHaveBeenCalled()
  })
})
