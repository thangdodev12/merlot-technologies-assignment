import type { ExecutionContext } from 'styled-components'
import type { Theme } from './theme'

export type ShadowName = keyof Theme['shadows']

/**
 * A box shadow from the theme.
 * `box-shadow: ${shadow('level4')};` -> `box-shadow: 0 1rem 2rem 0 rgba(30, 42, 50, 0.08);`.
 */
export const shadow =
  (name: ShadowName) =>
  ({ theme }: ExecutionContext) =>
    theme.shadows[name]
