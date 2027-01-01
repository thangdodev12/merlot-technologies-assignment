import styled, { css } from 'styled-components'
import { breakpointKeys, up, type Breakpoint } from '../../styles'

/**
 * Columns to span from a breakpoint upward. `0` hides the column.
 * A breakpoint left out inherits the one below it; with no `xs`, the column is full width.
 */
export type Spans = Partial<Record<Breakpoint, number>>

const spanStyles = (span: number) =>
  span === 0
    ? css`
        display: none;
      `
    : css`
        display: block;
        grid-column: span ${span} / span ${span};
      `

export const StyledCol = styled.div<{ $spans: Spans }>`
  min-width: 0;
  grid-column: 1 / -1;

  ${({ $spans }) =>
    breakpointKeys.map((bp) => {
      const span = $spans[bp]
      if (span === undefined) return null

      return bp === 'xs'
        ? spanStyles(span)
        : css`
            ${up(bp)} {
              ${spanStyles(span)}
            }
          `
    })}
`
