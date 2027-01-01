import { expect, test, type Page } from '@playwright/test'

// Freeze the browser clock: "today" is December 2026, so the earliest goal month is January 2027.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-15T10:00:00'))
  await page.goto('/')
})

const elements = (page: Page) => ({
  amount: page.getByRole('textbox', { name: 'Total amount' }),
  reachDate: page.getByRole('spinbutton', { name: 'Reach goal by' }),
  previous: page.getByRole('button', { name: 'Previous month' }),
  next: page.getByRole('button', { name: 'Next month' }),
  summary: page.getByRole('region', { name: 'Monthly amount' }),
  confirm: page.getByRole('button', { name: 'Confirm' }),
  dialog: page.getByRole('dialog', { name: 'Your saving goal is set!' }),
})

test('starts empty, without a plan, and with Confirm disabled', async ({ page }) => {
  const { amount, reachDate, previous, summary, confirm } = elements(page)

  await expect(amount).toHaveValue('')
  await expect(amount).toHaveAttribute('placeholder', '0')
  await expect(reachDate).toHaveAttribute('aria-valuetext', 'No month selected')
  await expect(previous).toBeDisabled()
  await expect(summary).toBeHidden()
  await expect(confirm).toBeDisabled()
})

test('plans a goal with the keyboard only, confirms it, and returns', async ({ page }) => {
  const { amount, reachDate, summary, confirm, dialog } = elements(page)

  await page.keyboard.press('Tab')
  await expect(amount).toBeFocused()
  await page.keyboard.type('25000')
  await expect(amount).toHaveValue('25,000')

  await page.keyboard.press('Tab')
  await expect(reachDate).toBeFocused()
  for (let i = 0; i < 10; i++) await page.keyboard.press('ArrowRight')
  await expect(reachDate).toHaveAttribute('aria-valuetext', 'October 2027')

  await expect(summary).toContainText('$2,500.00')
  await expect(summary).toContainText(
    "You're planning 10 monthly deposits to reach your $25,000 goal by October 2027.",
  )

  await page.keyboard.press('Tab')
  await expect(confirm).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('October 2027')
  await expect(dialog).toContainText('$2,500.00')
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused()

  // Focus stays inside the modal.
  for (const key of ['Tab', 'Tab', 'Shift+Tab', 'Tab']) {
    await page.keyboard.press(key)
    const focusInDialog = await page.evaluate(
      () => !document.activeElement || document.activeElement === document.body || !!document.activeElement.closest('dialog'),
    )
    expect(focusInDialog).toBe(true)
  }

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(confirm).toBeFocused()
})

test('keeps only numbers and formats the amount as money', async ({ page }) => {
  const { amount } = elements(page)

  await amount.pressSequentially('12a34.567')
  await expect(amount).toHaveValue('1,234.56')

  // fill() replaces the whole value in one input event, like pasting.
  await amount.fill('$3,500.45')
  await expect(amount).toHaveValue('3,500.45')
})

test('keeps the caret next to the same digit when editing in the middle', async ({ page }) => {
  const { amount } = elements(page)

  await amount.pressSequentially('1234')
  await expect(amount).toHaveValue('1,234')

  // Caret after "2": "1,2|34"
  await amount.evaluate((input: HTMLInputElement) => input.setSelectionRange(3, 3))
  await page.keyboard.type('9')

  await expect(amount).toHaveValue('12,934')
  expect(await amount.evaluate((input: HTMLInputElement) => input.selectionStart)).toBe(4)
})

test('never goes before next month', async ({ page }) => {
  const { reachDate, previous, next } = elements(page)

  await next.click()
  await expect(reachDate).toHaveAttribute('aria-valuetext', 'January 2027')
  await expect(previous).toBeDisabled()

  await reachDate.focus()
  await page.keyboard.press('ArrowLeft')
  await expect(reachDate).toHaveAttribute('aria-valuetext', 'January 2027')
})

test('picks a month and year from the panel', async ({ page }) => {
  const { amount, reachDate, summary } = elements(page)
  const panel = page.getByRole('dialog', { name: 'Choose month' })
  await amount.pressSequentially('24000')

  await reachDate.click()
  await expect(panel).toBeVisible()
  await expect(panel.getByRole('button', { name: 'Previous year' })).toHaveAttribute('aria-disabled', 'true')

  await panel.getByRole('button', { name: 'Next year' }).click()
  await panel.getByRole('button', { name: 'December 2028' }).click()

  await expect(panel).toBeHidden()
  await expect(reachDate).toBeFocused()
  await expect(reachDate).toHaveAttribute('aria-valuetext', 'December 2028')
  await expect(summary).toContainText('$1,000.00') // 24 deposits: January 2027 to December 2028

  await reachDate.click()
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await expect(reachDate).toHaveAttribute('aria-valuetext', 'December 2028')
})

test('matches the mobile or desktop layout', async ({ page }, testInfo) => {
  const { amount, reachDate, next, summary } = elements(page)
  await amount.pressSequentially('25000')
  await next.click()

  const amountBox = (await amount.boundingBox())!
  const reachBox = (await reachDate.boundingBox())!
  const card = (await page.getByRole('form', { name: 'Saving goal plan' }).boundingBox())!
  const sentenceAlign = await summary.locator('p').last().evaluate((el) => getComputedStyle(el).textAlign)

  if (testInfo.project.name === 'mobile') {
    expect(card.width).toBe(360)
    expect(reachBox.y).toBeGreaterThan(amountBox.y + amountBox.height) // stacked
    expect(sentenceAlign).toBe('center')
  } else {
    expect(card.width).toBe(560)
    expect(Math.abs(reachBox.y - amountBox.y)).toBeLessThan(2) // side by side
    expect(sentenceAlign).toBe('left')
  }
})

test('redirects an unknown URL to the saving goal screen', async ({ page }) => {
  await page.goto('/does-not-exist')

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Buy a house' })).toBeVisible()
  await expect(page.getByRole('banner').getByRole('img', { name: 'Origin' })).toBeVisible()
})
