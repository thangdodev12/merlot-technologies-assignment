import { screen } from '@testing-library/react'
import { renderWithTheme } from '../../test/render'
import { Header } from './Header'

describe('Header', () => {
  it('shows the Origin logo in a banner', () => {
    renderWithTheme(<Header />)

    const banner = screen.getByRole('banner')
    expect(banner).toContainElement(screen.getByRole('img', { name: 'Origin' }))
  })
})
