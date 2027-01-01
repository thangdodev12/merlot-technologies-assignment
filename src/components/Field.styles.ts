import styled from 'styled-components'
import { border, color, radius, space, typography } from '../styles'

/** Label above an input, shared by both fields of the goal card. */
export const FieldLabel = styled.label`
  display: block;
  margin-bottom: ${space('xxs')};
  ${typography('description')}
`

/** The bordered 56px box that holds an input. */
export const FieldBox = styled.div`
  display: flex;
  align-items: center;
  height: 3.5rem;
  background: ${color('white')};
  ${border}
  border-radius: ${radius('sm')};
  transition: border-color 0.2s;

  &:focus-within {
    border-color: ${color('brandSecondary')};
  }
`
