import { memo, useMemo, type HTMLAttributes } from 'react'
import { StyledCol, type Spans } from './Col.styles'

export interface ColProps extends HTMLAttributes<HTMLDivElement>, Spans {}

export const Col = memo(({ xs, sm, md, lg, xl, ...rest }: ColProps) => {
  const spans = useMemo(() => ({ xs, sm, md, lg, xl }), [xs, sm, md, lg, xl])

  return <StyledCol $spans={spans} {...rest} />
})

Col.displayName = 'Col'
