/**
 * Cross-platform elevation/shadow presets.
 * iOS uses shadow* props; Android uses `elevation`.
 */

import { Platform, ViewStyle } from 'react-native';

const make = (
  elevation: number,
  opacity: number,
  radius: number,
  offsetY: number,
): ViewStyle =>
  Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#11161A',
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height: offsetY },
    },
    android: { elevation },
    default: {},
  }) ?? {};

export const shadows = {
  none: {} as ViewStyle,
  sm: make(2, 0.06, 4, 1),
  md: make(4, 0.1, 8, 2),
  lg: make(8, 0.14, 16, 4),
} as const;

export type ShadowKey = keyof typeof shadows;
