import { memo } from 'react'
import logo from '../../assets/logo.svg'
import { Bar, Logo } from './Header.styles'

export const Header = memo(() => {
  return (
    <Bar>
      <Logo src={logo} alt="Origin" />
    </Bar>
  )
})

Header.displayName = 'Header'
