import styled from 'styled-components'
import { color, space, typography } from '../../styles'
import { FieldBox } from '../Field.styles'

export const Box = styled(FieldBox)`
  gap: ${space('xs')};
  padding-inline: ${space('sm')};
`

export const Input = styled.input`
  flex: 1;
  min-width: 0;
  height: 100%;
  outline: none;
  ${typography('headingSmall')}
  color: ${color('blueGray600')};

  &::placeholder {
    color: ${color('blueGray100')};
    opacity: 1;
  }
`
