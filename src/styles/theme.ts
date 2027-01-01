/** Origin design tokens, taken from the Figma file (see css.css / mobile.css at the repo root). */

export interface TypeStyle {
  fontFamily: string
  fontWeight: number
  lineHeight: string
  /** Size below the `md` breakpoint, in px. */
  mobileSize: number
  /** Size from the `md` breakpoint up, in px. */
  desktopSize: number
}

const fonts = {
  body: "'Work Sans', system-ui, sans-serif",
  heading: "'Rubik', system-ui, sans-serif",
}

const typography = {
  headingMedium: { fontFamily: fonts.heading, fontWeight: 500, lineHeight: '120%', mobileSize: 24, desktopSize: 32 },
  headingSmall: { fontFamily: fonts.heading, fontWeight: 500, lineHeight: '120%', mobileSize: 20, desktopSize: 24 },
  subtitle: { fontFamily: fonts.body, fontWeight: 400, lineHeight: '120%', mobileSize: 18, desktopSize: 20 },
  paragraph: { fontFamily: fonts.body, fontWeight: 400, lineHeight: '150%', mobileSize: 14, desktopSize: 16 },
  description: { fontFamily: fonts.body, fontWeight: 400, lineHeight: '150%', mobileSize: 12, desktopSize: 14 },
  caption: { fontFamily: fonts.body, fontWeight: 400, lineHeight: '1rem', mobileSize: 12, desktopSize: 12 },
  button: { fontFamily: fonts.body, fontWeight: 600, lineHeight: '1.25rem', mobileSize: 16, desktopSize: 16 },
} satisfies Record<string, TypeStyle>

export type TypographyName = keyof typeof typography

export const theme = {
  colors: {
    brandPrimary: '#1B31A8',
    brandSecondary: '#0079FF',
    white: '#FFFFFF',
    blueGray10: '#F4F8FA',
    blueGray50: '#E9EEF2',
    blueGray100: '#CBD5DC',
    blueGray300: '#8A9CA9',
    blueGray400: '#708797',
    blueGray600: '#4D6475',
    blueGray900: '#1E2A32',
    caption: '#1C1E1F',
  },
  fonts,
  typography,
  /** Spacing scale for margin, padding and gap (px in comments). */
  space: {
    xxs: '0.25rem', // 4
    xs: '0.5rem', // 8
    sm: '1rem', // 16
    md: '1.25rem', // 20
    lg: '1.5rem', // 24
    xl: '2rem', // 32
    '2xl': '2.5rem', // 40
    '3xl': '3rem', // 48
    '4xl': '3.5rem', // 56
  },
  shadows: {
    level4: '0 1rem 2rem 0 rgba(30, 42, 50, 0.08)',
  },
  radii: {
    sm: '0.25rem', // 4, inputs
    md: '0.5rem', // 8, cards and boxes
    full: '9999px', // fully rounded ends, e.g. the pill button
  },
} as const

export type Theme = typeof theme
