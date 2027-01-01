import { memo, useCallback, useMemo, useState, type SubmitEvent } from 'react'
import houseIcon from '../../assets/Icon.svg'
import { Button, Col, MoneyInput, MonthInput, Row } from '../../components'
import { monthOf, nextMonth, parseAmount, type YearMonth } from '../../utils'
import { calculatePlan } from './utils'
import { ConfirmModal } from './components/ConfirmModal'
import { PlanSummary } from './components/PlanSummary'
import { Actions, Card, Goal, GoalName, GoalType, Main, Summary, Title } from './SavingGoalPage.styles'

const GOAL_NAME = 'Buy a house'

export interface SavingGoalPageProps {
  /** The current month. Defaults to the month of the user's clock when the page loads. */
  today?: YearMonth
}

export const SavingGoalPage = memo(({ today: todayProp }: SavingGoalPageProps) => {
  const [today] = useState(() => todayProp ?? monthOf(new Date()))
  const [amount, setAmount] = useState('')
  const [reachDate, setReachDate] = useState<YearMonth | null>(null)
  const [isModalOpen, setModalOpen] = useState(false)

  // Keep prop identities stable so the memoized children only re-render when their data changes.
  const minReachDate = useMemo(() => nextMonth(today), [today])
  const total = useMemo(() => parseAmount(amount), [amount])
  const plan = useMemo(() => calculatePlan(total, reachDate, today), [total, reachDate, today])

  const handleSubmit = useCallback(
    (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (plan) setModalOpen(true)
    },
    [plan],
  )

  const closeModal = useCallback(() => setModalOpen(false), [])

  return (
    <>
      <Main>
        <Title>
          Let's plan your <strong>saving goal</strong>.
        </Title>

        <Card noValidate onSubmit={handleSubmit} aria-label="Saving goal plan">
          <Goal>
            <img src={houseIcon} alt="" width={64} height={64} />
            <div>
              <GoalName>{GOAL_NAME}</GoalName>
              <GoalType>Saving goal</GoalType>
            </div>
          </Goal>

          <Row gutter={16}>
            <Col md={7}>
              <MoneyInput label="Total amount" value={amount} onChange={setAmount} />
            </Col>
            <Col md={5}>
              <MonthInput
                label="Reach goal by"
                value={reachDate}
                min={minReachDate}
                onChange={setReachDate}
              />
            </Col>
          </Row>

          {plan && reachDate && (
            <Summary>
              <PlanSummary amount={total} goalMonth={reachDate} plan={plan} />
            </Summary>
          )}

          <Actions>
            <Button type="submit" disabled={!plan}>
              Confirm
            </Button>
          </Actions>
        </Card>
      </Main>

      {plan && reachDate && (
        <ConfirmModal
          open={isModalOpen}
          onClose={closeModal}
          goalName={GOAL_NAME}
          icon={houseIcon}
          amount={total}
          goalMonth={reachDate}
          plan={plan}
        />
      )}
    </>
  )
})

SavingGoalPage.displayName = 'SavingGoalPage'
