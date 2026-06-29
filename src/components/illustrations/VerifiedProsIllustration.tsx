import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Stop,
} from 'react-native-svg';
import { colors } from '@/theme';
import { IllustrationProps, ILLUSTRATION_RATIO } from './types';

/**
 * Original illustration: a verification shield with a check, plus a small
 * professional avatar badge — represents background-checked, trusted pros.
 */
export const VerifiedProsIllustration: React.FC<IllustrationProps> = ({
  width = 260,
}) => {
  const height = width * ILLUSTRATION_RATIO;
  return (
    <Svg width={width} height={height} viewBox="0 0 280 240" fill="none">
      <Defs>
        <LinearGradient id="vpBlob" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.primarySurface} />
          <Stop offset="1" stopColor={colors.primaryLight} stopOpacity={0.35} />
        </LinearGradient>
        <LinearGradient id="vpShield" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.primaryLight} />
          <Stop offset="1" stopColor={colors.primary} />
        </LinearGradient>
      </Defs>

      {/* Backdrop */}
      <Ellipse cx="140" cy="126" rx="116" ry="104" fill="url(#vpBlob)" />
      <Circle cx="52" cy="86" r="6" fill={colors.secondaryLight} opacity={0.7} />
      <Circle cx="226" cy="70" r="8" fill={colors.primary} opacity={0.5} />
      <Circle cx="44" cy="168" r="9" fill={colors.secondaryLight} opacity={0.5} />

      {/* Shield */}
      <G>
        <Path
          d="M140 60 L186 76 L186 124 C186 156 165 176 140 188 C115 176 94 156 94 124 L94 76 Z"
          fill="url(#vpShield)"
        />
        <Path
          d="M140 72 L174 84 L174 124 C174 148 158 164 140 174 C122 164 106 148 106 124 L106 84 Z"
          fill={colors.white}
          opacity={0.16}
        />
        {/* Checkmark */}
        <Path
          d="M122 124 l13 14 l24 -28"
          stroke={colors.white}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </G>

      {/* Verified pro avatar badge */}
      <G>
        <Circle cx="196" cy="150" r="26" fill={colors.white} stroke={colors.primarySurface} strokeWidth={3} />
        <Circle cx="196" cy="142" r="9" fill={colors.secondary} />
        <Path d="M180 166 C181 154 211 154 212 166 Z" fill={colors.secondary} />
        {/* small check tick */}
        <Circle cx="214" cy="134" r="9" fill={colors.success} />
        <Path d="M210 134 l3 3 l5 -6" stroke={colors.white} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </G>

      {/* Sparkles */}
      <Path d="M70 116 l0 11 M64.5 121.5 l11 0" stroke={colors.secondary} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M210 100 l0 8 M206 104 l8 0" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
};
