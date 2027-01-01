# Proposal

## Why

Origin needs a saving goal plan simulation screen so users can see how much to set aside each month to reach the "Buy a house" goal by a chosen month. The app is still the Vite starter page, so this screen has to be built from scratch: it must match the Figma mockups on mobile and desktop, apply the business rules correctly, and come with meaningful automated tests.

## What Changes

- Replace the Vite starter page with the "Buy a house" saving goal screen: header with the Origin logo, page title, and a goal card.
- Add a **Total amount** money input (`amount`) that accepts only digits and one decimal point (up to 2 decimals) and shows the value with thousands separators (e.g. `3500.45` → `3,500.45`). It starts empty with a placeholder.
- Add a **Reach goal by** month input (`reachDate`) that starts empty with a placeholder, allows only future months (the earliest is next month), steps one month at a time with its arrow buttons, and with the Left/Right arrow keys when focused.
- Add a **Monthly amount** block that appears only when both inputs are filled. It shows `total amount / number of months`, to 2 decimals, and a summary sentence: "You're planning **N monthly deposits** to reach your **$X** goal by **Month Year**."
  - The number of months is `(goalYear - currentYear) * 12 + (goalMonth - currentMonth)`, computed on the client with no API call (December 2026 → December 2027 = 12).
- Add a **Confirm** button. When the plan is complete, it opens a modal summarizing the plan the user set. The button is disabled until both inputs are filled.
- Responsive, mobile-first layout with a single 768px breakpoint. Below it the inputs stack, the summary text is centered, and the Confirm button width is a percentage of the card. From 768px up the card is 560px wide and the inputs sit side by side.
- Replace the starter-page styles with Origin design tokens (colors, Work Sans / Rubik typography, shadow) provided through a styled-components theme.
- Add an automated test setup and tests for the business rules and the main interactions.
- Remove the Vite starter assets and styles that are no longer used.

## Capabilities

### New Capabilities

- `saving-goal-simulation`: The saving goal plan simulation screen: the total amount and target month inputs and their validation, the monthly deposit calculation and summary, the confirmation modal, and the responsive layout.

### Modified Capabilities

_None. This is the project's first capability._

## Impact

- **Code**: `src/` (`App.tsx`, `App.styles.ts`, `main.tsx`, `styles/GlobalStyle.ts`) is replaced. New feature components, pure calculation and formatting helpers, and a theme are added. The existing `components/Grid` (`Row`/`Col`) and `styles/media.ts` breakpoints are reused.
- **Assets**: Uses the SVGs already exported to `src/assets/` (`logo.svg`, `Icon.svg`, `dollar-sign.svg`, `arrow-left.svg`, `arrow-right.svg`). Removes `hero.png`, `react.svg`, `vite.svg`, `dollar-sign copy.svg` and `public/icons.svg`.
- **Dependencies**: Adds web fonts (Work Sans, Rubik) and dev dependencies for testing (Vitest, Testing Library, jsdom). `styled-components` is already installed.
- **APIs**: None. All calculation happens on the client.
- **Docs**: Updates `README.md` with how to run the app and its tests and the business rules.
