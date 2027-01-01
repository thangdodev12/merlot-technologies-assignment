import { memo, useCallback, useEffect, useId, useMemo, useRef, type SyntheticEvent } from 'react'
import { Button } from '../../../../components'
import { formatDeposits, type SavingPlan } from '../../utils'
import { formatCurrency, formatGoalAmount, formatMonthYear, type YearMonth } from '../../../../utils'
import { Details, Dialog, Icon, Intro, Title } from './ConfirmModal.styles'

export interface ConfirmModalProps {
  open: boolean
  onClose: () => void
  goalName: string
  icon: string
  amount: number
  goalMonth: YearMonth
  plan: SavingPlan
}

/** Tells the user their saving goal plan was set, with a summary of it. */
export const ConfirmModal = memo(({
  open,
  onClose,
  goalName,
  icon,
  amount,
  goalMonth,
  plan,
}: ConfirmModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()

  const text = useMemo(
    () => ({
      goalAmount: formatGoalAmount(amount),
      goalMonth: formatMonthYear(goalMonth),
      deposits: formatDeposits(plan.deposits),
      monthlyAmount: formatCurrency(plan.monthlyAmount),
    }),
    [amount, goalMonth, plan],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = useCallback(() => {
    returnFocusRef.current?.focus()
    returnFocusRef.current = null
    onClose()
  }, [onClose])

  // Escape fires `cancel`; let the parent close the dialog through `open`.
  const handleCancel = useCallback(
    (event: SyntheticEvent) => {
      event.preventDefault()
      onClose()
    },
    [onClose],
  )

  return (
    <Dialog ref={dialogRef} aria-labelledby={titleId} onClose={handleClose} onCancel={handleCancel}>
      <Icon src={icon} alt="" width={64} height={64} />
      <Title id={titleId}>Your saving goal is set!</Title>
      <Intro>Here is the plan for your {goalName.toLowerCase()} goal.</Intro>

      <Details>
        <div>
          <dt>Goal</dt>
          <dd>{goalName}</dd>
        </div>
        <div>
          <dt>Total amount</dt>
          <dd>{text.goalAmount}</dd>
        </div>
        <div>
          <dt>Reach goal by</dt>
          <dd>{text.goalMonth}</dd>
        </div>
        <div>
          <dt>Deposits</dt>
          <dd>{text.deposits}</dd>
        </div>
        <div>
          <dt>Monthly amount</dt>
          <dd>{text.monthlyAmount}</dd>
        </div>
      </Details>

      <Button type="button" onClick={onClose} autoFocus>
        Close
      </Button>
    </Dialog>
  )
})

ConfirmModal.displayName = 'ConfirmModal'
