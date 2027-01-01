import { memo, useMemo, type CSSProperties, type HTMLAttributes } from 'react'
import { StyledRow } from './Row.styles'

/** A single gap for both axes, or `[columnGap, rowGap]`, in px. */
export type Gutter = number | [number, number]

export interface RowProps extends HTMLAttributes<HTMLDivElement> {
  /** Number of grid columns. Default 12. */
  columns?: number
  gutter?: Gutter
  align?: CSSProperties['alignItems']
  justify?: CSSProperties['justifyItems']
}

export const Row = memo(({ columns = 12, gutter = 0, align, justify, ...rest }: RowProps) => {
  const [columnGap, rowGap] = useMemo(
    () => (Array.isArray(gutter) ? gutter : [gutter, gutter]),
    [gutter],
  )

  return (
    <StyledRow
      $columns={columns}
      $columnGap={columnGap}
      $rowGap={rowGap}
      $align={align}
      $justify={justify}
      {...rest}
    />
  )
})

Row.displayName = 'Row'
