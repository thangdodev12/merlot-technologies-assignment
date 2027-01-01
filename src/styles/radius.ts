import type { ExecutionContext } from 'styled-components'
import type { Theme } from './theme'

export type RadiusName = keyof Theme['radii']

/**
 * A corner radius from the theme.
 * `border-radius: ${radius('md')};` -> `border-radius: 0.5rem;`.
 */
export const radius =
  (name: RadiusName) =>
  ({ theme }: ExecutionContext) =>
    theme.radii[name]
