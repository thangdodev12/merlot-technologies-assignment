import { memo, type ComponentProps } from 'react'
import { StyledButton } from './Button.styles'

export type ButtonProps = ComponentProps<'button'>

/** Primary pill button. Full width on mobile, 320px and centered from `md`. */
export const Button = memo((props: ButtonProps) => {
  return <StyledButton {...props} />
})

Button.displayName = 'Button'
