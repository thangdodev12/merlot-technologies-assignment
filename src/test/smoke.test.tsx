import { render, screen } from '@testing-library/react'

describe('test setup', () => {
  it('renders React and has jest-dom matchers', () => {
    render(<p>hello</p>)
    expect(screen.getByText('hello')).toBeInTheDocument()
  })

  it('supports <dialog> showModal and close', () => {
    const dialog = document.createElement('dialog')
    const onClose = () => dialog.setAttribute('data-closed', '')
    dialog.addEventListener('close', onClose)
    document.body.append(dialog)

    dialog.showModal()
    expect(dialog).toHaveAttribute('open')

    dialog.close()
    expect(dialog).not.toHaveAttribute('open')
    expect(dialog).toHaveAttribute('data-closed')
    dialog.remove()
  })
})
