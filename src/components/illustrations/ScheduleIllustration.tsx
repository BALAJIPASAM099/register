import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { colors } from '@/theme';
import { IllustrationProps, ILLUSTRATION_RATIO } from './types';

/**
 * Original illustration: a calendar with a confirmed day and a clock badge,
 * surrounded by celebratory confetti — represents scheduling on your terms
 * and getting started.
 */
export const ScheduleIllustration: React.FC<IllustrationProps> = ({
  width = 260,
}) => {
  const height = width * ILLUSTRATION_RATIO;
  return (
    <Svg width={width} height={height} viewBox="0 0 280 240" fill="none">
      <Defs>
        <LinearGradient id="scBlob" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.primarySurface} />
          <Stop offset="1" stopColor={colors.primaryLight} stopOpacity={0.35} />
        </LinearGradient>
      </Defs>

      {/* Backdrop */}
      <Ellipse cx="140" cy="126" rx="116" ry="104" fill="url(#scBlob)" />

      {/* Confetti */}
      <Rect x="58" y="70" width="9" height="9" rx="2" fill={colors.secondary} transform="rotate(20 62 74)" />
      <Rect x="214" y="78" width="8" height="8" rx="2" fill={colors.primary} transform="rotate(-15 218 82)" />
      <Circle cx="48" cy="140" r="5" fill={colors.secondaryLight} />
      <Circle cx="232" cy="150" r="6" fill={colors.primary} opacity={0.6} />
      <Path d="M70 188 l8 0 M74 184 l0 8" stroke={colors.secondary} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M212 116 l7 0 M215.5 112.5 l0 7" stroke={colors.primary} strokeWidth={2.2} strokeLinecap="round" />

      {/* Calendar */}
      <G>
        {/* Rings */}
        <Rect x="113" y="74" width="6" height="16" rx="3" fill={colors.primaryDark} />
        <Rect x="161" y="74" width="6" height="16" rx="3" fill={colors.primaryDark} />
        {/* Body */}
        <Rect x="90" y="84" width="100" height="98" rx="12" fill={colors.white} stroke={colors.primary} strokeWidth={2} />
        {/* Header */}
        <Path d="M90 96 C90 89 95 84 102 84 L178 84 C185 84 190 89 190 96 L190 106 L90 106 Z" fill={colors.primary} />
        {/* Day grid */}
        <G fill={colors.gray300}>
          <Circle cx="110" cy="124" r="5" />
          <Circle cx="132" cy="124" r="5" />
          <Circle cx="154" cy="124" r="5" />
          <Circle cx="110" cy="146" r="5" />
          <Circle cx="170" cy="124" r="5" />
          <Circle cx="170" cy="146" r="5" />
          <Circle cx="110" cy="168" r="5" />
          <Circle cx="132" cy="168" r="5" />
        </G>
        {/* Confirmed day */}
        <Circle cx="154" cy="156" r="14" fill={colors.secondary} />
        <Path
          d="M147 156 l5 5 l9 -10"
          stroke={colors.white}
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </G>

      {/* Clock badge */}
      <G>
        <Circle cx="196" cy="118" r="22" fill={colors.white} stroke={colors.primarySurface} strokeWidth={3} />
        <Circle cx="196" cy="118" r="22" fill="none" stroke={colors.primary} strokeWidth={2} opacity={0.5} />
        <Path d="M196 106 l0 12 l8 6" stroke={colors.primary} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </G>
    </Svg>
  );
};
