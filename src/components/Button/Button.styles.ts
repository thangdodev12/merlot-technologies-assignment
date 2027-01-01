import styled from 'styled-components'
import { color, radius, space, typography, up } from '../../styles'

export const StyledButton = styled.button`
  display: block;
  width: 100%;
  height: 3.5rem;
  margin-inline: auto;
  padding: ${space(0, 'lg')};
  border-radius: ${radius('full')};
  background: ${color('brandPrimary')};
  color: ${color('white')};
  ${typography('button')}
  transition: opacity 0.2s;

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:focus-visible {
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${up('md')} {
    width: 20rem;
  }
`
