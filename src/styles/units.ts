const ROOT_FONT_SIZE = 16

/** Converts a design value in px (as in Figma) to rem: rem(24) -> "1.5rem". */
export const rem = (px: number) => `${px / ROOT_FONT_SIZE}rem`
