import type { ExecutionContext } from 'styled-components'
import type { Theme } from './theme'

export type SpaceKey = keyof Theme['space']

/**
 * Spacing from the theme scale, for margin, padding and gap.
 * `padding: ${space('xl', 'lg')};` -> `padding: 2rem 1.5rem;`. Also accepts 0 and 'auto'.
 */
export const space =
  (...values: (SpaceKey | 0 | 'auto')[]) =>
  ({ theme }: ExecutionContext) =>
    values.map((value) => (value === 0 || value === 'auto' ? String(value) : theme.space[value])).join(' ')
