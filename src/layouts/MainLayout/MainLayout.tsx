import { memo } from 'react'
import { Outlet } from 'react-router'
import { Header } from '../../components'

/** Header shared by every page, with the current page below it. */
export const MainLayout = memo(() => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
})

MainLayout.displayName = 'MainLayout'
