import { rem } from './units'

/** Mobile-first breakpoints (min-width, px). `md` matches the 768px desktop cut in the design. */
export const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
} as const

export type Breakpoint = keyof typeof breakpoints

export const breakpointKeys = Object.keys(breakpoints) as Breakpoint[]

/** `${up('md')} { ... }` applies from the `md` breakpoint upward. */
export const up = (bp: Breakpoint) => `@media (min-width: ${rem(breakpoints[bp])})`
