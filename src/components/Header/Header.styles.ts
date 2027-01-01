import styled from 'styled-components'
import { color, space, up } from '../../styles'

export const Bar = styled.header`
  display: flex;
  align-items: center;
  height: 3.5rem;
  padding-inline: ${space('sm')};
  background: ${color('white')};

  ${up('md')} {
    height: 5rem;
    padding-inline: ${space('4xl')};
  }
`

export const Logo = styled.img`
  width: 4.6875rem;
  height: 1.5rem;

  ${up('md')} {
    width: 6.25rem;
    height: 2rem;
  }
`
