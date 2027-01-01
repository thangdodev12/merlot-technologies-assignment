# Tasks

## 1. Setup

- [x] 1.1 Add Vitest, jsdom, `@testing-library/react`, `@testing-library/user-event` and `@testing-library/jest-dom` as dev dependencies; configure `test` in `vite.config.ts` (jsdom, setup file) and add `test` / `test:watch` scripts; verify `npm test` runs and passes with a trivial smoke test
- [x] 1.2 Add a test setup file that registers jest-dom matchers and stubs `HTMLDialogElement.prototype.showModal` / `close` for jsdom; verify a throwaway test can call `showModal()` and see the `open` attribute
- [x] 1.3 Install `@fontsource/work-sans` and `@fontsource/rubik` and import weights 400/500/600 in `main.tsx`; verify `npm run build` succeeds and the fonts appear in `dist/assets`

## 2. Theme and global styles

- [x] 2.1 Create `styles/theme.ts` with the colors, fonts and shadow from `css.css` and the two-size type scale from design.md, and type it through `DefaultTheme` module augmentation; verify `npm run build` type-checks a `props.theme` access
- [x] 2.2 Add a `typography(name)` helper that outputs the mobile size and an `up('md')` desktop override; verify with a unit test that the generated CSS contains both sizes for `headingSmall`
- [x] 2.3 Rewrite `GlobalStyle.ts` to use the theme (page background, body font and color, reset) and wrap the app in `ThemeProvider` in `main.tsx`; verify the dev server shows the Work Sans font on the `#F4F8FA` background

## 3. Business rules (`utils/`, `pages/saving-goal/utils/`)

- [x] 3.1 Implement `month.ts` (`YearMonth`, `addMonths`, `monthsBetween`, `compareMonths`, `nextMonth`, `formatMonthYear`, `toMonthValue` for `YYYY-MM`); verify with unit tests for year boundaries, December 2026 → December 2027 = 12 and December 2026 → January 2027 = 1
- [x] 3.2 Implement `money.ts` (`sanitizeAmountInput`, `formatAmountInput`, `parseAmount`, `formatCurrency`, `formatGoalAmount`); verify with table-driven tests: `12a3` → `123`, `10.456` → `10.45`, `1.2.3` → `1.23`, `$3,500.45` → `3500.45`, `3500.45` → `3,500.45`, `1234567` → `1,234,567`, leading zeros, `$25,000` vs `$500.50`
- [x] 3.3 Implement `plan.ts` (`calculatePlan(amount, goalMonth, today)` returning deposits and monthly amount, or `null` when the amount is 0 or no month is selected); verify with tests for the mockup case (October 2017 → October 2021, `25,000` → 48 deposits, `$520.83`), `12,000` over 12 and 24 months, and the `null` cases

## 4. Shared components

- [x] 4.1 Create `components/Header` with the Origin logo (`logo.svg`, 75×24 mobile / 100×32 desktop, height 56 / 80); verify it renders an image named "Origin" in a component test
- [x] 4.2 Create `components/Button` (primary, pill, `#1B31A8`, height 56, 100% width on mobile and 320px from `md`, disabled style); verify a component test that a disabled button does not call `onClick`

## 5. Total amount input

- [x] 5.1 Build `MoneyInput` (label, `$` icon, `name="amount"`, `inputMode="decimal"`, placeholder `0`, controlled with the cleaned string) using `sanitizeAmountInput` / `formatAmountInput`; verify component tests for typing letters, extra decimals, a second dot, and pasting `$3,500.45`
- [x] 5.2 Add caret preservation in `useLayoutEffect`; verify a component test that typing `9` after `2` in `1,234` gives `12,934` with the caret after `9`, plus a deletion case

## 6. Reach goal by input

- [x] 6.1 Build `MonthInput` (label, spinbutton with `aria-valuetext`, chevron buttons named "Previous month" / "Next month", placeholder when empty, hidden `reachDate` input); verify component tests for the empty state, first "Next month" press selecting the month after today, stepping across a year, and the previous button disabled at the minimum
- [x] 6.2 Add Left/Right arrow key handling on the focused spinbutton with the same limits; verify component tests for Right from October 2027 and Left at January 2027 with today December 2026

## 7. Plan summary and confirmation

- [x] 7.1 Build `PlanSummary` (Monthly amount label and value, gray summary sentence with bold parts, singular "deposit", centered on mobile and left aligned from `md`); verify component tests for the `$25,000` / October 2027 sentence and the singular `$500.50` / January 2027 sentence
- [x] 7.2 Build `ConfirmModal` on `<dialog>` showing goal name, total, target month, deposits and monthly amount, with a close button; verify component tests that it shows the plan, closes on Escape and on the close button, and calls back so focus can return

## 8. Saving goal page

- [x] 8.1 Build `SavingGoalPage` (accepts `today`, holds `amount` and `reachDate`, uses `calculatePlan`, title, card with house icon and goal name, inputs in `Row gutter={16}` / `Col md={7}` / `Col md={5}`, `PlanSummary` only when the plan exists, Confirm disabled until then, modal); verify an integration test of the full flow with today December 2026: empty state → block hidden and Confirm disabled → fill both → `$2,500.00` and the sentence → Confirm → modal → Escape → focus back on Confirm
- [x] 8.2 Apply the layout values from design.md (card, spacing, mobile and desktop differences); verify by hand in the dev server at 360px and 1440px widths against the two screenshots

## 9. Cleanup and documentation

- [x] 9.1 Replace `App.tsx` with the page (today from `new Date()`), delete `App.styles.ts`, `hero.png`, `react.svg`, `vite.svg`, `dollar-sign copy.svg` and `public/icons.svg`, and update the page title and favicon in `index.html`; verify `npm run build` and `npm run lint` pass and `grep -r vite src` finds nothing left from the starter
- [x] 9.2 Rewrite `README.md` with how to install, run, test and build, the business rules (month count, rounding, minimum month), and the project structure; verify every command listed runs as written

## 10. Final check

- [x] 10.1 Run `npm test`, `npm run lint` and `npm run build` together and check each spec scenario has a matching test; verify all pass
- [ ] 10.2 Check keyboard-only use (Tab order, arrow keys, Confirm, Escape) and a screen reader pass in the browser; verify the month input reads "Reach goal by, October 2027"
