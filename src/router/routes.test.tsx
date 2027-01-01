import { screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { renderWithTheme } from '../test/render'
import { paths } from './paths'
import { routes } from './routes'

const renderAt = (url: string) => {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  renderWithTheme(<RouterProvider router={router} />)

  return router
}

describe('routes', () => {
  it('shows the saving goal screen with the header at /', () => {
    renderAt(paths.savingGoal)

    expect(screen.getByRole('banner')).toContainElement(screen.getByRole('img', { name: 'Origin' }))
    expect(screen.getByRole('heading', { name: 'Buy a house' })).toBeInTheDocument()
  })

  it('redirects unknown URLs to the saving goal screen', async () => {
    const router = renderAt('/does-not-exist')

    expect(await screen.findByRole('heading', { name: 'Buy a house' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe(paths.savingGoal)
  })
})
