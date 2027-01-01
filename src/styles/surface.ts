import { css } from 'styled-components'
import { color } from './color'
import { radius } from './radius'
import { shadow } from './shadow'

/** Raised white surface: the goal card, the confirmation modal and the month panel. */
export const card = css`
  background: ${color('white')};
  border-radius: ${radius('md')};
  box-shadow: ${shadow('level4')};
`

/** Thin light border around fields and boxes. */
export const border = css`
  border: 1px solid ${color('blueGray50')};
`
