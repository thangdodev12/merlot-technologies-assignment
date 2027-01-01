import styled from 'styled-components'
import { card, color, space, typography, up } from '../../styles'

export const Main = styled.main`
  padding-bottom: ${space('2xl')};
`

export const Title = styled.h1`
  margin: ${space('xl', 'sm', 'lg')};
  ${typography('subtitle')}
  color: ${color('brandPrimary')};
  text-align: center;

  ${up('md')} {
    margin-top: ${space('3xl')};
  }
`

export const Card = styled.form`
  width: 100%;
  padding: ${space('xl', 'lg', '2xl')};
  ${card}

  ${up('sm')} {
    width: 35rem;
    margin-inline: auto;
    padding: ${space('2xl')};
  }
`

export const Goal = styled.div`
  display: flex;
  align-items: center;
  gap: ${space('sm')};
  margin-bottom: ${space('lg')};
`

export const GoalName = styled.h2`
  ${typography('headingSmall')}
`

export const GoalType = styled.p`
  ${typography('paragraph')}
  color: ${color('blueGray400')};
`

export const Summary = styled.div`
  margin-top: ${space('lg')};
`

export const Actions = styled.div`
  margin-top: ${space('xl')};
`
