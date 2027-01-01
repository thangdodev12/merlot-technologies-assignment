import styled from 'styled-components'
import { card, color, radius, space, typography } from '../../../../styles'

export const Dialog = styled.dialog`
  width: min(calc(100% - ${space('xl')}), 25rem);
  padding: ${space('xl', 'lg', 'lg')};
  border: none;
  ${card}
  text-align: center;

  &::backdrop {
    background: rgba(30, 42, 50, 0.5);
  }
`

export const Icon = styled.img`
  margin: ${space(0, 'auto', 'sm')};
`

export const Title = styled.h2`
  ${typography('headingSmall')}
`

export const Intro = styled.p`
  margin-top: ${space('xs')};
  ${typography('paragraph')}
  color: ${color('blueGray400')};
`

export const Details = styled.dl`
  margin: ${space('lg', 0)};
  padding: ${space('sm')};
  border-radius: ${radius('md')};
  background: ${color('blueGray10')};
  text-align: left;
  ${typography('paragraph')}

  div {
    display: flex;
    justify-content: space-between;
    gap: ${space('sm')};
    padding-block: ${space('xxs')};
  }

  dd {
    font-weight: 600;
    text-align: right;
  }
`
