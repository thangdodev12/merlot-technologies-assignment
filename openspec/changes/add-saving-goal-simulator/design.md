# Design

## Context

The app (at the repo root; it started in `my-app/`) is a Vite + React 19 + TypeScript app. Its page is still the Vite starter, already converted to styled-components (`App.styles.ts`, `styles/GlobalStyle.ts`). Two pieces built during exploration are kept:

- `src/styles/media.ts`: mobile-first breakpoints (`xs 0`, `sm 576`, `md 768`, `lg 992`, `xl 1200`) and `up(bp)`.
- `src/components/Grid`: `Row` (12-column CSS grid, `gutter`) and `Col` (per-breakpoint spans, full width by default).

Design sources are in the repo root: Figma screenshots (desktop 1440, mobile 360), `css.css` (desktop values and design tokens) and `mobile.css` (mobile values). The SVG assets are exported to `src/assets/`. There is no test runner yet.

See proposal.md for motivation and specs/saving-goal-simulation/spec.md for the required behavior.

## Goals / Non-Goals

**Goals:**
- Keep the business rules in pure functions with no React or DOM (the `utils/` folders), so they can be tested exhaustively and read on their own.
- Make "today" an input of the screen, so tests and the mockup scenario (October 2017 → October 2021 = 48 deposits) are deterministic.
- Make every design value (colors, fonts, type scale, shadow) come from one theme, not from literals scattered through components.

**Non-Goals:**
- No routing, state library, persistence, or backend. The plan exists only on the page.
- No other saving goals: "Buy a house" is fixed.
- No animation when the Monthly amount block appears.
- No visual regression (screenshot) tests. Closeness to the mockup is checked by hand against the screenshots.

## Decisions

### 1. Page folder, shared components and pure utils

```
src/
  pages/saving-goal/
    SavingGoalPage.tsx  state, layout, wires the pieces together
    components/
      PlanSummary/      Monthly amount block + summary sentence
      ConfirmModal/
    utils/
      plan.ts           calculatePlan(amount, goalMonth, currentMonth) -> { deposits, monthlyAmount }
      copy.ts           "N monthly deposits"
  components/           shared: MoneyInput, MonthInput, Field, Grid, Button, Header
  utils/
    month.ts            YearMonth type, addMonths, monthsBetween, compare, formatMonthYear
    money.ts            sanitizeAmountInput, formatAmountInput, parseAmount, formatCurrency
  styles/               theme, GlobalStyle, media, typography helper
```

Everything specific to this screen stays in its page folder. The two inputs are reusable form controls, so they live in `components/`, and the helpers they need (`month.ts`, `money.ts`) live in the top-level `utils/` so shared components never import from a page. Alternative: group by type only (`components/`, `hooks/`, `utils/` at the top level). Rejected because the reader has to jump between folders to understand one screen.

### 2. Months as `{ year, month }`, not `Date`

`YearMonth = { year: number; month: number }` with `month` 1–12. `monthsBetween(a, b) = (b.year - a.year) * 12 + (b.month - a.month)` is the rule exactly as the spec states it. Using `Date` would bring in day-of-month and time zone issues (for example, adding one month to January 31), which have nothing to do with this feature. `formatMonthYear` uses `Intl.DateTimeFormat('en-US', { month: 'long' })` only for display.

### 3. "Today" is passed in

`SavingGoalPage` takes an optional `today: YearMonth` prop, defaulting to the current month from `new Date()` in `App`. Every component below receives the minimum month it needs. Tests pass a fixed month instead of mocking the system clock, which keeps tests independent of each other and lets the October 2017 mockup scenario run unchanged. Alternative: `vi.useFakeTimers()` + `setSystemTime`. Rejected as the main approach because it is global and interferes with `user-event` timers.

### 4. Amount kept as a string while typing

The input value is a cleaned decimal string (`"3500.45"`, `"10."`, `""`). Keeping a string preserves in-progress states that a number would lose (a trailing `.` or `.0`). `parseAmount` converts it to a number only for the calculation; `formatAmountInput` adds thousands separators for display.

On each change, `sanitizeAmountInput` keeps only digits and the first `.`, then drops digits beyond 2 decimals. Leading zeros are trimmed (`"007"` → `"7"`, but `"0.5"` stays).

### 5. Caret position after reformatting

Reformatting changes the text length, which makes the browser put the caret at the end. In the change handler, `MoneyInput` counts the digits and dot before the caret in the raw input, writes the formatted text to the input, and places the caret after the same count (`caretAfterFormat`). Doing it in the handler, rather than in a `useLayoutEffect`, also covers the case where nothing valid was typed: the cleaned value is unchanged, React does not re-render, and the effect would never run. Backspace or Delete next to a separator moves the caret past it first, so the digit beyond it is deleted instead of the separator reappearing. Alternative: a library such as `react-number-format`. Rejected because this is the core of the component being evaluated, and about 20 lines of tested logic is easy to read.

`inputMode="decimal"` brings up the numeric keyboard on mobile. `type="number"` is not used because it cannot show commas.

### 6. Month input as an ARIA spinbutton

The middle part of "Reach goal by" is a focusable element with `role="spinbutton"`, `aria-labelledby` (the label), `aria-valuetext` ("October 2027" or "No month selected"), and `aria-valuenow` / `aria-valuemin` as month offsets from today. It handles Left/Right keys. The two chevrons are `<button>`s with `aria-label` "Previous month" / "Next month"; the previous one has `disabled` at the minimum or with nothing selected. A hidden `<input name="reachDate" value="YYYY-MM">` keeps the recommended field name. Alternatives: `<input type="month">` looks nothing like the mockup and has no consistent support in Safari; a `<select>` does not match the design either.

The state lives in `SavingGoalPage` (`reachDate: YearMonth | null`); `MonthInput` is controlled (`value`, `min`, `onChange`) and holds no state of its own.

### 7. Monthly amount rounding

`monthlyAmount = amount / deposits`, kept as a full-precision number; `formatCurrency` rounds it to cents with `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })`. For the summary's total, `minimumFractionDigits` is 0 for whole numbers and 2 otherwise. Rounding only at display time avoids rounding twice.

### 8. Theme with tokens and a two-size type scale

`styles/theme.ts` holds the colors, fonts and shadow from `css.css`, and a type scale where each style has a mobile and a desktop size:

| Token | Font | Weight | Mobile | Desktop |
|---|---|---|---|---|
| `headingMedium` | Rubik | 500 | 24 | 32 |
| `headingSmall` | Rubik | 500 | 20 | 24 |
| `subtitle` | Work Sans | 400 | 18 | 20 |
| `paragraph` | Work Sans | 400 | 14 | 16 |
| `description` | Work Sans | 400 | 12 | 14 |
| `caption` | Work Sans | 400 | 12 | 12 |
| `button` | Work Sans | 600 | 16 | 16 |

A `typography(name)` helper returns the font, line height and size with the `up('md')` override, so components never write type media queries themselves. The theme type is added to `DefaultTheme` through module augmentation, for typed `props.theme` access. `GlobalStyle` is rewritten to use the theme (page background `#F4F8FA`, body font, reset).

Fonts are self-hosted with `@fontsource/work-sans` and `@fontsource/rubik` (weights 400/500/600 only), which avoids a third-party request and the flash of fallback text.

### 9. Layout values

| Part | Mobile (< 768) | Desktop (≥ 768) | Source |
|---|---|---|---|
| Header | height 56, logo 75×24, padding-left 16 | height 80, logo 100×32, padding-left 56 | CSS; padding estimated from screenshots |
| Title | margin 32 / 24 | margin 48 / 24 | estimated from screenshots |
| Card | full width, padding 32 24 40, radius 8 top | 560 wide, padding 40, radius 8, shadow level4 | CSS; padding estimated |
| Inputs | stacked, `Col` full width | `Row gutter={16}`, `Col md={7}` / `md={5}` (273 / 191 vs 272 / 192 px) | CSS |
| Input box | height 56, border `#E9EEF2`, radius 4 | same | CSS |
| Monthly block | border `#E9EEF2`, radius 8, summary centered | same, summary left | screenshots (CSS reported no border) |
| Confirm | `width: 100%` of the card content | `width: 320px`, centered | user decision / CSS |

The `Row`/`Col` grid is used only for the two inputs; the rest is single-column flow with margins.

### 10. Confirmation modal with native `<dialog>`

`ConfirmModal` wraps `<dialog>` opened with `showModal()`. This gives focus trapping, Escape to close, the backdrop and the top layer from the browser. On close, focus returns to the element that opened it. Alternative: a portal with a hand-made focus trap. Rejected as more code to get right for the same result.

### 11. Testing approach

Vitest (shares the Vite config) with jsdom, `@testing-library/react`, `@testing-library/user-event` and `@testing-library/jest-dom`.

- **`utils` unit tests** cover every spec rule with table-driven cases: month arithmetic across years, the minimum month, input cleaning, formatting, the 48-deposit mockup case, rounding.
- **Component tests** go through user events and accessible queries (`getByRole('spinbutton', { name: 'Reach goal by' })`), not implementation details: typing and pasting into `MoneyInput`, caret position, buttons and arrow keys on `MonthInput`, modal opening and Escape.
- **One page-level test** runs the whole flow: empty state → fill both → block appears with the right sentence → Confirm → modal content.

Each spec scenario maps to at least one test.

## Risks / Trade-offs

- **jsdom does not implement `HTMLDialogElement.showModal()` / `close()`.** → Add a small stub in the test setup file that sets the `open` attribute and dispatches `close`. Focus trapping is left to the browser and checked by hand.
- **Caret logic can misbehave on some mobile keyboards** that insert text in unusual ways. → Base the logic on `selectionStart` after the change event, not on key events; test deletions, insertions in the middle and paste.
- **Spacing values estimated from screenshots may be a few pixels off.** → Kept as named constants in one place so they are quick to adjust when compared against Figma.
- **Very large amounts lose floating-point precision** beyond about 15 significant digits. → Accepted. No reasonable house goal comes close, and the spec sets no upper limit.
- **The Monthly amount block appearing changes the card height**, which can feel abrupt. → Accepted for now (no animation in scope).
- **"Today" is read once when the page loads.** If the page stays open across a month boundary, the minimum month is stale until reload. → Accepted for a simulation screen.

## Migration Plan

Not applicable: nothing is deployed yet. Removing the starter files and styles is part of the tasks.
