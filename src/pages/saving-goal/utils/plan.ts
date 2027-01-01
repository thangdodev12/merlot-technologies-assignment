import { monthsBetween, type YearMonth } from '../../../utils'

export interface SavingPlan {
  /** Number of monthly deposits from the current month to the goal month. */
  readonly deposits: number
  /** Total amount / deposits, unrounded. Round only for display. */
  readonly monthlyAmount: number
}

/**
 * The saving plan for a goal, or `null` while the inputs are incomplete:
 * no amount above 0, no goal month, or a goal month that is not in the future.
 */
export const calculatePlan = (
  amount: number,
  goalMonth: YearMonth | null,
  today: YearMonth,
): SavingPlan | null => {
  if (goalMonth === null || !(amount > 0)) return null

  const deposits = monthsBetween(today, goalMonth)
  if (deposits < 1) return null

  return { deposits, monthlyAmount: amount / deposits }
}
