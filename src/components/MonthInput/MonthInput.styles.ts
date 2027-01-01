import styled from 'styled-components'
import { color, space, typography } from '../../styles'
import { FieldBox } from '../Field.styles'

/** Anchor for the month panel, which opens under the field. */
export const Root = styled.div`
  position: relative;
`

export const Box = styled(FieldBox)`
  justify-content: space-between;
  padding-inline: ${space('xxs')};
`

export const ArrowButton = styled.button`
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;

  &:hover:not(:disabled, [aria-disabled='true']) {
    background: ${color('blueGray10')};
  }

  &:disabled,
  &[aria-disabled='true'] {
    opacity: 0.3;
  }
`

export const Spinner = styled.div`
  flex: 1;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  ${typography('paragraph')}
  cursor: pointer;
  user-select: none;

  &:focus {
    outline: none;
  }
`

export const MonthName = styled.span<{ $placeholder: boolean }>`
  font-weight: 600;
  color: ${({ $placeholder }) => color($placeholder ? 'blueGray100' : 'blueGray900')};
`

export const Year = styled.span<{ $placeholder: boolean }>`
  color: ${({ $placeholder }) => color($placeholder ? 'blueGray100' : 'blueGray400')};
`
