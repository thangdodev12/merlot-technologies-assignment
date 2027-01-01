import type { ExecutionContext } from 'styled-components'
import type { Theme } from './theme'

export type ColorName = keyof Theme['colors']

/**
 * A colour from the theme, for color, background, border and outline.
 * `color: ${color('blueGray900')};` -> `color: #1E2A32;`.
 */
export const color =
  (name: ColorName) =>
  ({ theme }: ExecutionContext) =>
    theme.colors[name]
