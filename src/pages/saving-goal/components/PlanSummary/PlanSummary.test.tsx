import { screen, within } from '@testing-library/react'
import { renderWithTheme } from '../../../../test/render'
import type { YearMonth } from '../../../../utils'
import { calculatePlan } from '../../utils'
import { PlanSummary } from './PlanSummary'

const december2026: YearMonth = { year: 2026, month: 12 }

const renderSummary = (amount: number, goalMonth: YearMonth) => {
  const plan = calculatePlan(amount, goalMonth, december2026)
  if (!plan) throw new Error('expected a complete plan')
  renderWithTheme(<PlanSummary amount={amount} goalMonth={goalMonth} plan={plan} />)

  return screen.getByRole('region', { name: 'Monthly amount' })
}

describe('PlanSummary', () => {
  it('shows the monthly amount and the plan sentence', () => {
    const summary = renderSummary(25000, { year: 2027, month: 10 })

    expect(within(summary).getByText('$2,500.00')).toBeInTheDocument()
    expect(summary).toHaveTextContent(
      "You're planning 10 monthly deposits to reach your $25,000 goal by October 2027.",
    )
  })

  it('uses the singular for one deposit and shows cents on the goal', () => {
    const summary = renderSummary(500.5, { year: 2027, month: 1 })

    expect(within(summary).getByText('$500.50', { selector: 'p' })).toBeInTheDocument()
    expect(summary).toHaveTextContent(
      "You're planning 1 monthly deposit to reach your $500.50 goal by January 2027.",
    )
  })

  it('highlights the deposits, goal and month', () => {
    const summary = renderSummary(25000, { year: 2027, month: 10 })

    const highlighted = within(summary)
      .getAllByText((_, element) => element?.tagName === 'STRONG')
      .map((element) => element.textContent)
    expect(highlighted).toEqual(['10 monthly deposits', '$25,000', 'October 2027.'])
  })
})
