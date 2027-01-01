# Origin — Saving goal simulator

A single screen where a user plans saving towards the **"Buy a house"** goal: they enter a total amount and the month they want to reach it, and see how much to deposit each month.

Built with React 19, TypeScript, Vite, React Router and styled-components. Tested with Vitest and Testing Library.

## Getting started

Requires Node.js 22.12 or later and [pnpm](https://pnpm.io) (`npm install -g pnpm`, or see pnpm.io for other options).

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the dev server with hot reload |
| `pnpm test` | Runs all tests once |
| `pnpm test:watch` | Runs tests in watch mode |
| `pnpm test:system` | Builds the app and runs the system tests in Chrome (mobile and desktop) |
| `pnpm test:system:ui` | Opens the Playwright UI to run and debug system tests |
| `pnpm lint` | Lints with oxlint |
| `pnpm build` | Type-checks and builds to `dist/` |
| `pnpm preview` | Serves the `dist/` build locally |

## Business rules

| Rule | Behavior |
|---|---|
| **Number of months** | `(goalYear - currentYear) * 12 + (goalMonth - currentMonth)`. In December 2026, December 2027 is **12** months and January 2027 is **1**. |
| **Monthly amount** | `total amount / number of months`, shown in US dollars with 2 decimals, rounded to the nearest cent only when displayed. |
| **Earliest month** | The month after the current one. The current month and past months cannot be selected, so the number of months is always at least 1. |
| **Total amount input** | Accepts digits and one decimal point with at most 2 decimals. Anything else typed or pasted is ignored. Shown with thousands separators (`3500.45` → `3,500.45`). |
| **Reach goal by input** | Arrow buttons, or the Left / Right arrow keys while focused, move one month at a time. With nothing selected, the first step forward selects the earliest month. |
| **Empty state** | Both inputs start empty with placeholders. The Monthly amount block is hidden and Confirm is disabled until the amount is above 0 and a month is selected. |
| **Confirm** | Opens a modal summarizing the plan. Escape or the Close button closes it and returns focus to Confirm. |

Everything is calculated in the browser; there is no API. "Today" is read once from the user's clock when the page loads.

The mockup reads "48 monthly deposits … by October 2020" next to an October 2021 date. The sentence here always uses the selected month and year. A test reproduces the mockup's numbers by setting today to October 2017: $25,000 over 48 months shows **$520.83**.

## Project structure

```
src/
  router/                      Route config (routes.tsx) and URLs (paths.ts)
  layouts/MainLayout/          Header shared by every page, with the page in an <Outlet />
  pages/saving-goal/           The screen, served at /
    SavingGoalPage.tsx         State and layout of the screen
    components/
      PlanSummary/             Monthly amount and plan sentence
      ConfirmModal/            Native <dialog> with the plan summary
    utils/
      plan.ts                  calculatePlan: number of deposits and monthly amount
      copy.ts                  "1 monthly deposit" / "10 monthly deposits"
  components/                  Shared UI
    MoneyInput/                "Total amount": cleaning, separators, caret position
    MonthInput/                "Reach goal by": ARIA spinbutton with arrow buttons and keys
    Field.styles.ts            Label and bordered box shared by both inputs
    Header/, Button/, Grid/    Header, primary button, Row / Col grid
  utils/                       Pure helpers, no React
    month.ts                   Month arithmetic and formatting ({ year, month }, no Date maths)
    money.ts                   Amount input cleaning and formatting, currency display
  styles/                      Theme (design tokens), typography helper, breakpoints, global styles
  test/                        Test setup and render helper
```

Each component sits next to its test file and its styles: `Button.tsx` holds the markup and logic, `Button.styles.ts` the styled-components, `Button.test.tsx` the tests.

## Design decisions

- **Business rules live in pure functions** (`utils/` and `pages/saving-goal/utils/`). They are tested exhaustively with table-driven tests and can be read without any UI code.
- **Months are `{ year, month }` values, not `Date`s**, so time zones and day-of-month edge cases cannot affect the count.
- **"Today" is a prop** of `SavingGoalPage`. Tests pass a fixed month instead of mocking the system clock.
- **The amount is kept as a cleaned string while typing** (`"10."`, `"10.0"`), so in-progress values are not lost. It is parsed to a number only for the calculation.
- **The caret stays next to the same digit** when separators are added or removed. Backspace next to a separator deletes the digit beyond it.
- **Accessibility**: labelled inputs, a `spinbutton` that announces "October 2027" or "No month selected", named arrow buttons, and a native `<dialog>` for focus trapping and Escape.
- **Mobile-first styles** with one breakpoint at 768px (`styles/media.ts`). Type styles have a mobile and a desktop size in the theme, applied through `typography(name)`.
- **Routing** uses React Router with a layout route: `MainLayout` renders the header and the current page. The saving goal screen is at `/`; unknown URLs redirect there. To add a page, add its URL to `router/paths.ts` and a child route in `router/routes.tsx`.
- **Fonts are self-hosted** (Work Sans 400/600, Rubik 500) through `@fontsource`.

## Testing

```bash
pnpm test
```

- **Unit tests** cover every business rule in the `utils/` folders: month arithmetic across years, input cleaning, formatting, rounding and the mockup case.
- **Component tests** drive each input and the modal through user events and accessible queries: typing, pasting, caret position, arrow buttons and keys, the earliest-month limit, Escape.
- **A page test** runs the whole flow: empty state → filling both inputs → the plan appears → Confirm → modal → back.

### System tests

```bash
pnpm test:system
```

[Playwright](https://playwright.dev) builds the app, serves it with `vite preview`, and drives it in Google Chrome at 360×783 (mobile) and 1440×900 (desktop). The browser clock is frozen at December 2026 so the month rules are deterministic. They cover what jsdom cannot:

- a keyboard-only run: Tab order, arrow keys, Enter to confirm, focus kept inside the modal, Escape, focus back on Confirm;
- typing, pasting and caret position in a real input;
- the mobile and desktop layouts (card width, stacked or side-by-side inputs, summary alignment).

The tests use the installed Google Chrome (`channel: 'chrome'`). Without Chrome, run `pnpm exec playwright install chromium` and remove `channel` from `system-test/playwright.config.ts`. Reports go to `system-test/playwright-report/`.

### Unit test notes

jsdom does not implement `<dialog>.showModal()`, so `src/test/setup.ts` provides a small stub. jsdom also does not lay out pages, so layout is covered by the system tests and was compared by hand against the Figma screenshots at 360px and 1440px.
