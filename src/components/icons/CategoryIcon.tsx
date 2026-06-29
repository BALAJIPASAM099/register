import React from 'react';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { colors } from '@/theme';

export type CategoryIconName =
  | 'cleaning'
  | 'plumbing'
  | 'electrical'
  | 'painting'
  | 'ac'
  | 'carpentry'
  | 'pest'
  | 'more';

interface CategoryIconProps {
  name: CategoryIconName;
  size?: number;
  color?: string;
}

/**
 * Simple, original line-style icons for service categories. Stroked paths
 * keep them crisp at any size and tintable via `color`.
 */
export const CategoryIcon: React.FC<CategoryIconProps> = ({
  name,
  size = 26,
  color = colors.primary,
}) => {
  const stroke = color;
  const sw = 1.8;
  const common = {
    stroke,
    strokeWidth: sw,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'cleaning' && (
        <>
          {/* sparkle / shine */}
          <Path d="M9 3 l1.4 3.6 L14 8 l-3.6 1.4 L9 13 l-1.4-3.6 L4 8 l3.6-1.4 Z" {...common} />
          <Path d="M17 12 l.9 2.1 L20 15 l-2.1.9 L17 18 l-.9-2.1 L14 15 l2.1-.9 Z" {...common} />
        </>
      )}

      {name === 'plumbing' && (
        // water drop
        <Path d="M12 3 C12 3 19 10.5 19 15 a7 7 0 0 1 -14 0 C5 10.5 12 3 12 3 Z" {...common} />
      )}

      {name === 'electrical' && (
        // lightning bolt
        <Path d="M13 2 L5 13 H11 L10 22 L19 10 H13 Z" {...common} />
      )}

      {name === 'painting' && (
        <>
          {/* paint roller */}
          <Rect x="4" y="4" width="13" height="6" rx="2" {...common} />
          <Path d="M17 7 h2.5 a1.5 1.5 0 0 1 1.5 1.5 V11 a1.5 1.5 0 0 1 -1.5 1.5 H11" {...common} />
          <Path d="M11 12.5 V16 a1.5 1.5 0 0 1 -1.5 1.5 H9" {...common} />
          <Rect x="6.5" y="17" width="5" height="4.5" rx="1.2" {...common} />
        </>
      )}

      {name === 'ac' && (
        <>
          {/* AC unit */}
          <Rect x="3" y="5" width="18" height="9" rx="2" {...common} />
          <Line x1="3" y1="11" x2="21" y2="11" {...common} />
          <Path d="M7 17 c0 1.5 0 2 -1.5 2.5" {...common} />
          <Path d="M12 17 c0 1.5 0 2 -1.5 2.5" {...common} />
          <Path d="M17 17 c0 1.5 0 2 -1.5 2.5" {...common} />
        </>
      )}

      {name === 'carpentry' && (
        <>
          {/* hammer */}
          <Path d="M14 3 l7 7 -2.5 2.5 -7 -7 Z" {...common} />
          <Line x1="11.5" y1="5.5" x2="16" y2="10" {...common} />
          <Path d="M12 11 L5.5 17.5 a2.1 2.1 0 0 0 3 3 L15 14" {...common} />
        </>
      )}

      {name === 'pest' && (
        <>
          {/* bug */}
          <Circle cx="12" cy="13" r="5" {...common} />
          <Line x1="12" y1="8" x2="12" y2="18" {...common} />
          <Path d="M9 6 l1.6 2 M15 6 l-1.6 2" {...common} />
          <Path d="M7 11 H4 M7 14 H4 M7 17 l-2.5 1.5" {...common} />
          <Path d="M17 11 H20 M17 14 H20 M17 17 l2.5 1.5" {...common} />
        </>
      )}

      {name === 'more' && (
        <>
          <Circle cx="6" cy="6" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="12" cy="6" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="18" cy="6" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="6" cy="12" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="12" cy="12" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="18" cy="12" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="6" cy="18" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="12" cy="18" r="1.6" fill={stroke} stroke="none" />
          <Circle cx="18" cy="18" r="1.6" fill={stroke} stroke="none" />
        </>
      )}
    </Svg>
  );
};
