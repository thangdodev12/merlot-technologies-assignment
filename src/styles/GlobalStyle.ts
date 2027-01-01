import { createGlobalStyle } from 'styled-components'
import { color } from './color'

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-height: 100svh;
    background: ${color('blueGray10')};
    color: ${color('blueGray900')};
    font-family: ${({ theme }) => theme.fonts.body};
    /* 120%, written unitless so each element scales it with its own font size. */
    line-height: 1.2;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1,
  h2,
  h3,
  p,
  dl,
  dd {
    margin: 0;
  }

  strong,
  b {
    font-weight: 600;
  }

  button,
  input {
    font: inherit;
    color: inherit;
  }

  /* Buttons and inputs start bare: each styled one adds its own border and background. */
  button,
  input {
    padding: 0;
    border: none;
    background: transparent;
  }

  button {
    cursor: pointer;
  }

  button:disabled {
    cursor: default;
  }

  :focus-visible {
    outline: 2px solid ${color('brandSecondary')};
    outline-offset: 2px;
  }

  /* Browsers give dialogs their own text colour; use the page's instead. */
  dialog {
    color: inherit;
  }

  img,
  svg {
    display: block;
  }
`

export default GlobalStyle
