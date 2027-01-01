import styled from 'styled-components'
import { border, card, color, radius, space, typography } from '../../styles'

/** The panel that opens under the month field. */
export const Panel = styled.div`
  position: absolute;
  top: calc(100% + ${space('xs')});
  right: 0;
  z-index: 10;
  /* As wide as the field, and never narrower than three comfortable month columns. */
  width: max(100%, 17.5rem);
  padding: ${space('sm')};
  ${card}
  ${border}
`

export const YearRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${space('xs')};
`

export const YearLabel = styled.span`
  ${typography('paragraph')}
  font-weight: 600;
`

export const MonthGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${space('xs')};
`

/** The selected month is styled from `aria-pressed`, the same state screen readers announce. */
export const MonthButton = styled.button`
  height: 2.5rem;
  ${border}
  border-radius: ${radius('sm')};
  background: ${color('white')};
  ${typography('description')}

  &[aria-pressed='true'] {
    border-color: ${color('brandPrimary')};
    background: ${color('brandPrimary')};
    color: ${color('white')};
  }

  &:hover:not(:disabled) {
    border-color: ${color('brandSecondary')};
  }

  &:disabled {
    color: ${color('blueGray100')};
  }
`
