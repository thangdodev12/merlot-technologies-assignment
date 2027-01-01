import { css } from 'styled-components'
import { up } from './media'
import { theme, type TypographyName } from './theme'
import { rem } from './units'

/** Font, weight, line height and size for a type style, with the desktop size from `md` up. */
export const typography = (name: TypographyName) => {
  const style = theme.typography[name]

  return css`
    font-family: ${style.fontFamily};
    font-weight: ${style.fontWeight};
    line-height: ${style.lineHeight};
    font-size: ${rem(style.mobileSize)};

    ${style.desktopSize !== style.mobileSize &&
    css`
      ${up('md')} {
        font-size: ${rem(style.desktopSize)};
      }
    `}
  `
}
