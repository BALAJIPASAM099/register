/**
 * HomeHelp brand color palette.
 *
 * Centralize every color here so screens and components never hard-code
 * hex values. Reference these via the `theme` object (see ./index.ts).
 */

export const palette = {
  // Brand
  primary: '#0F9D8C', // teal — HomeHelp brand
  primaryDark: '#0B7C6F',
  primaryLight: '#3FC1B0',
  primarySurface: '#E6F6F3',

  secondary: '#FF7A45', // warm accent for CTAs / highlights
  secondaryDark: '#E25E2B',
  secondaryLight: '#FFA77E',

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F8FAFB',
  gray100: '#F1F4F6',
  gray200: '#E3E8EC',
  gray300: '#CBD3D9',
  gray400: '#9AA6AE',
  gray500: '#6B7780',
  gray600: '#4A555D',
  gray700: '#333C42',
  gray800: '#1F262B',
  gray900: '#11161A',

  // Semantic
  success: '#2E9E5B',
  warning: '#E6A100',
  error: '#D64545',
  info: '#2F80ED',

  transparent: 'transparent',
} as const;

/**
 * Semantic color tokens — what a color is *used for*, not what it *is*.
 * Components should prefer these over raw palette entries.
 */
export const colors = {
  ...palette,

  background: palette.gray50,
  surface: palette.white,
  border: palette.gray200,
  divider: palette.gray100,

  text: palette.gray900,
  textSecondary: palette.gray600,
  textMuted: palette.gray400,
  textInverse: palette.white,

  overlay: 'rgba(17, 22, 26, 0.5)',
} as const;

export type ColorName = keyof typeof colors;
