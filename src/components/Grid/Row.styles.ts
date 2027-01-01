import type { CSSProperties } from 'react'
import styled from 'styled-components'
import { rem } from '../../styles'

interface StyledRowProps {
  $columns: number
  $columnGap: number
  $rowGap: number
  $align?: CSSProperties['alignItems']
  $justify?: CSSProperties['justifyItems']
}

export const StyledRow = styled.div<StyledRowProps>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: ${({ $rowGap, $columnGap }) => `${rem($rowGap)} ${rem($columnGap)}`};
  ${({ $align }) => $align && `align-items: ${$align};`}
  ${({ $justify }) => $justify && `justify-items: ${$justify};`}
`
