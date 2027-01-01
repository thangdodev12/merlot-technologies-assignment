import styled from 'styled-components'
import { border, color, radius, space, typography, up } from '../../../../styles'

export const Box = styled.section`
  ${border}
  border-radius: ${radius('md')};
  overflow: hidden;
`

export const Total = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${space('xs')};
  padding: ${space('lg')};
  background: ${color('white')};

  ${up('md')} {
    padding: ${space('md', 'xl')};
  }
`

export const Label = styled.h3`
  ${typography('subtitle')}
`

export const Amount = styled.p`
  ${typography('headingMedium')}
  color: ${color('brandSecondary')};
  text-align: right;
  white-space: nowrap;
`

export const Sentence = styled.p`
  padding: ${space('lg', 'xl')};
  background: ${color('blueGray10')};
  ${typography('caption')}
  color: ${color('caption')};
  text-align: center;

  ${up('md')} {
    text-align: left;
  }
`
