import { memo, useMemo } from 'react'
import { formatDeposits, type SavingPlan } from '../../utils'
import { formatCurrency, formatGoalAmount, formatMonthYear, type YearMonth } from '../../../../utils'
import { Amount, Box, Label, Sentence, Total } from './PlanSummary.styles'

export interface PlanSummaryProps {
  amount: number
  goalMonth: YearMonth
  plan: SavingPlan
}

/** The monthly amount and the sentence that explains the plan. */
export const PlanSummary = memo(({ amount, goalMonth, plan }: PlanSummaryProps) => {
  const text = useMemo(
    () => ({
      monthlyAmount: formatCurrency(plan.monthlyAmount),
      deposits: formatDeposits(plan.deposits),
      goalAmount: formatGoalAmount(amount),
      goalMonth: formatMonthYear(goalMonth),
    }),
    [amount, goalMonth, plan],
  )

  return (
    <Box aria-label="Monthly amount">
      <Total>
        <Label>Monthly amount</Label>
        <Amount>{text.monthlyAmount}</Amount>
      </Total>
      <Sentence>
        You're planning <strong>{text.deposits}</strong> to reach your{' '}
        <strong>{text.goalAmount}</strong> goal by{' '}
        <strong>{text.goalMonth}.</strong>
      </Sentence>
    </Box>
  )
})

PlanSummary.displayName = 'PlanSummary'
