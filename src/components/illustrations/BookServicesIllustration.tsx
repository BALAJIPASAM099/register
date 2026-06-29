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
 * Original illustration: a cozy home with a floating "service" badge —
 * represents browsing and booking trusted services for your home.
 */
export const BookServicesIllustration: React.FC<IllustrationProps> = ({
  width = 260,
}) => {
  const height = width * ILLUSTRATION_RATIO;
  return (
    <Svg width={width} height={height} viewBox="0 0 280 240" fill="none">
      <Defs>
        <LinearGradient id="bsBlob" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.primarySurface} />
          <Stop offset="1" stopColor={colors.primaryLight} stopOpacity={0.35} />
        </LinearGradient>
        <LinearGradient id="bsRoof" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={colors.primaryLight} />
          <Stop offset="1" stopColor={colors.primary} />
        </LinearGradient>
      </Defs>

      {/* Backdrop */}
      <Ellipse cx="140" cy="128" rx="116" ry="104" fill="url(#bsBlob)" />
      <Circle cx="46" cy="64" r="7" fill={colors.secondaryLight} opacity={0.7} />
      <Circle cx="232" cy="80" r="5" fill={colors.primary} opacity={0.6} />
      <Circle cx="226" cy="170" r="9" fill={colors.secondaryLight} opacity={0.5} />

      {/* Ground */}
      <Rect x="70" y="186" width="140" height="8" rx="4" fill={colors.primary} opacity={0.18} />

      {/* House */}
      <G>
        <Rect x="98" y="116" width="84" height="74" rx="8" fill={colors.white} stroke={colors.primary} strokeWidth={2} />
        {/* Roof */}
        <Path d="M88 120 L140 76 L192 120 Z" fill="url(#bsRoof)" />
        {/* Chimney */}
        <Rect x="168" y="88" width="11" height="22" rx="2" fill={colors.primaryDark} />
        {/* Door */}
        <Rect x="129" y="150" width="24" height="40" rx="4" fill={colors.primary} />
        <Circle cx="148" cy="170" r="2.4" fill={colors.white} />
        {/* Window */}
        <Rect x="106" y="130" width="22" height="22" rx="3" fill={colors.secondaryLight} />
        <Path d="M117 130 L117 152 M106 141 L128 141" stroke={colors.white} strokeWidth={1.6} />
      </G>

      {/* Service badge with checkmark */}
      <G>
        <Circle cx="182" cy="150" r="20" fill={colors.secondary} />
        <Path
          d="M173 150 l6 6 l12 -13"
          stroke={colors.white}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </G>

      {/* Sparkles */}
      <Path d="M64 132 l0 12 M58 138 l12 0" stroke={colors.secondary} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M210 116 l0 9 M205.5 120.5 l9 0" stroke={colors.primary} strokeWidth={2.2} strokeLinecap="round" />
    </Svg>
  );
};
