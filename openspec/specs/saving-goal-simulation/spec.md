# saving-goal-simulation Specification

## Purpose

Lets a user simulate saving towards the "Buy a house" goal: they enter a total amount and a target month, and see how much they need to deposit each month to reach it.

## Requirements

### Requirement: Goal screen content
The screen SHALL show a header with the Origin logo, the title "Let's plan your **saving goal**.", and a card with the house icon, the goal name "Buy a house" and the subtitle "Saving goal", followed by the "Total amount" and "Reach goal by" inputs and a "Confirm" button.

#### Scenario: Screen opens
- **WHEN** the user opens the app
- **THEN** the header, title, goal card, both labelled inputs and the Confirm button are visible

### Requirement: Total amount starts empty
The "Total amount" input (named `amount`) SHALL start empty and show the placeholder `0` next to a `$` sign.

#### Scenario: Initial state
- **WHEN** the screen first loads
- **THEN** the amount input has no value and shows the placeholder `0`

### Requirement: Total amount accepts only numbers
The amount input SHALL accept only digits and a single decimal point, with at most 2 digits after it. Any other character typed or pasted SHALL be ignored.

#### Scenario: Letters are ignored
- **WHEN** the user types `12a3`
- **THEN** the input shows `123`

#### Scenario: Only two decimals are kept
- **WHEN** the user types `10.456`
- **THEN** the input shows `10.45`

#### Scenario: Only one decimal point is kept
- **WHEN** the user types `1.2.3`
- **THEN** the input shows `1.23`

#### Scenario: Pasted text is cleaned
- **WHEN** the user pastes `$3,500.45`
- **THEN** the input shows `3,500.45`

### Requirement: Total amount is formatted as money
The amount input SHALL show its value with comma thousands separators and keep the decimals the user entered. Editing in the middle of the value SHALL keep the caret next to the same digit after reformatting.

#### Scenario: Thousands separators
- **WHEN** the user types `3500.45`
- **THEN** the input shows `3,500.45`

#### Scenario: Large value
- **WHEN** the user types `1234567`
- **THEN** the input shows `1,234,567`

#### Scenario: Caret stays in place
- **GIVEN** the input shows `1,234` with the caret after `2`
- **WHEN** the user types `9`
- **THEN** the input shows `12,934` and the caret is after `9`

### Requirement: Reach goal by starts empty
The "Reach goal by" input (named `reachDate`) SHALL start with no month selected and show a placeholder in place of the month and year.

#### Scenario: Initial state
- **WHEN** the screen first loads
- **THEN** no month is selected, a placeholder is shown, and the previous-month button is disabled

### Requirement: Reach goal by allows only future months
The earliest month the user can select SHALL be the month after the current month. The current month and past months SHALL NOT be selectable.

#### Scenario: Cannot go before next month
- **GIVEN** the current month is December 2026 and the selected month is January 2027
- **WHEN** the user presses the previous-month button
- **THEN** the selection stays January 2027 and the previous-month button is disabled

### Requirement: Arrow buttons change the month
The next-month and previous-month buttons SHALL move the selection one month forward or back, crossing year boundaries. With no month selected, the next-month button SHALL select the month after the current month.

#### Scenario: First selection
- **GIVEN** the current month is December 2026 and no month is selected
- **WHEN** the user presses the next-month button
- **THEN** January 2027 is selected

#### Scenario: Step forward across a year
- **GIVEN** December 2027 is selected
- **WHEN** the user presses the next-month button
- **THEN** January 2028 is selected

#### Scenario: Step back
- **GIVEN** the current month is December 2026 and October 2027 is selected
- **WHEN** the user presses the previous-month button
- **THEN** September 2027 is selected

### Requirement: Keyboard changes the month
When the "Reach goal by" input has focus, the Right arrow key SHALL act like the next-month button and the Left arrow key like the previous-month button, with the same limits.

#### Scenario: Right arrow
- **GIVEN** the input has focus and October 2027 is selected
- **WHEN** the user presses the Right arrow key
- **THEN** November 2027 is selected

#### Scenario: Left arrow at the earliest month
- **GIVEN** the current month is December 2026, the input has focus and January 2027 is selected
- **WHEN** the user presses the Left arrow key
- **THEN** January 2027 stays selected

### Requirement: Number of months
The number of monthly deposits SHALL be `(goalYear - currentYear) * 12 + (goalMonth - currentMonth)`, using the user's current month. It is computed on the client with no network request.

#### Scenario: One year ahead
- **GIVEN** the current month is December 2026
- **WHEN** December 2027 is selected
- **THEN** the number of monthly deposits is 12

#### Scenario: Next month
- **GIVEN** the current month is December 2026
- **WHEN** January 2027 is selected
- **THEN** the number of monthly deposits is 1

### Requirement: Monthly amount calculation
The monthly amount SHALL be the total amount divided by the number of monthly deposits, shown as US dollars with comma thousands separators and exactly 2 decimals, rounded to the nearest cent.

#### Scenario: Matches the mockup
- **GIVEN** the current month is October 2017
- **WHEN** the total amount is `25,000` and October 2021 is selected
- **THEN** the monthly amount shows `$520.83` for 48 monthly deposits

#### Scenario: Recalculates on change
- **GIVEN** the current month is December 2026 and the total amount is `12,000`
- **WHEN** the selection changes from December 2027 to December 2028
- **THEN** the monthly amount changes from `$1,000.00` to `$500.00`

### Requirement: Monthly amount block visibility
The "Monthly amount" block, including its summary sentence, SHALL be shown only when the total amount is greater than 0 and a month is selected. Otherwise it SHALL be hidden.

#### Scenario: Hidden at start
- **WHEN** the screen first loads
- **THEN** the Monthly amount block is not shown

#### Scenario: Shown when both inputs are filled
- **WHEN** the user enters an amount and selects a month
- **THEN** the Monthly amount block is shown

#### Scenario: Hidden again when the amount is cleared
- **GIVEN** the Monthly amount block is shown
- **WHEN** the user clears the amount input
- **THEN** the Monthly amount block is hidden

### Requirement: Plan summary sentence
Below the monthly amount, the screen SHALL show "You're planning **N monthly deposits** to reach your **$X** goal by **Month Year**." using the current values. `N` uses "deposit" when it is 1. `$X` shows no decimals for a whole number and 2 decimals otherwise.

#### Scenario: Summary uses the current values
- **GIVEN** the current month is December 2026
- **WHEN** the total amount is `25,000` and October 2027 is selected
- **THEN** the summary reads "You're planning 10 monthly deposits to reach your $25,000 goal by October 2027."

#### Scenario: Singular deposit
- **GIVEN** the current month is December 2026
- **WHEN** the total amount is `500.50` and January 2027 is selected
- **THEN** the summary reads "You're planning 1 monthly deposit to reach your $500.50 goal by January 2027."

### Requirement: Confirm availability
The Confirm button SHALL be disabled until the total amount is greater than 0 and a month is selected.

#### Scenario: Disabled when incomplete
- **WHEN** only the amount is filled
- **THEN** the Confirm button is disabled

#### Scenario: Enabled when complete
- **WHEN** both inputs are filled
- **THEN** the Confirm button is enabled

### Requirement: Confirmation modal
Pressing Confirm SHALL open a modal telling the user their saving goal plan was set, with the goal name, total amount, target month, number of monthly deposits and monthly amount. It SHALL close with its close button or the Escape key, and focus SHALL return to the Confirm button.

#### Scenario: Modal shows the plan
- **GIVEN** the current month is December 2026, the amount is `25,000` and October 2027 is selected
- **WHEN** the user presses Confirm
- **THEN** a modal opens showing "Buy a house", `$25,000`, October 2027, 10 monthly deposits and `$2,500.00`

#### Scenario: Close with Escape
- **GIVEN** the modal is open
- **WHEN** the user presses Escape
- **THEN** the modal closes and the Confirm button has focus

#### Scenario: Keyboard focus stays inside
- **GIVEN** the modal is open
- **WHEN** the user presses Tab repeatedly
- **THEN** focus stays on elements inside the modal

### Requirement: Responsive layout
The layout SHALL follow the mobile mockup below 768px viewport width and the desktop mockup from 768px up.

#### Scenario: Mobile
- **WHEN** the viewport is narrower than 768px
- **THEN** the card spans the full width, the two inputs are stacked, the summary sentence is centered, and the Confirm button width is a percentage of the card

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider
- **THEN** the card is 560px wide and centered, the two inputs are side by side, the summary sentence is left aligned, and the Confirm button is 320px wide and centered

### Requirement: Accessible inputs
Both inputs SHALL have visible labels tied to them, and the month input SHALL announce the selected month and year (or that none is selected) to assistive technology. The arrow buttons SHALL have accessible names.

#### Scenario: Screen reader names
- **WHEN** a screen reader user focuses the month input with October 2027 selected
- **THEN** it is announced as "Reach goal by", "October 2027"

#### Scenario: Arrow button names
- **WHEN** a screen reader user reaches the arrow buttons
- **THEN** they are announced as "Previous month" and "Next month"
