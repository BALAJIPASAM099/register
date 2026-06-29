/**
 * Single entry point for the design system.
 *
 * Usage:
 *   import { theme } from '@/theme';
 *   ...style={{ padding: theme.spacing.lg, color: theme.colors.primary }}
 */

import { colors, palette } from './colors';
import { spacing, radius } from './spacing';
import {
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  textVariants,
} from './typography';
import { shadows } from './shadows';

export const theme = {
  colors,
  palette,
  spacing,
  radius,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  textVariants,
  shadows,
} as const;

export type Theme = typeof theme;

export { colors, palette } from './colors';
export { spacing, radius } from './spacing';
export {
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  textVariants,
} from './typography';
export { shadows } from './shadows';

export type { ColorName } from './colors';
export type { SpacingKey, RadiusKey } from './spacing';
export type { TextVariant } from './typography';
export type { ShadowKey } from './shadows';
