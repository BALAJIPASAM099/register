import React from 'react';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';
import { colors } from '@/theme';

export type UiIconName =
  | 'search'
  | 'bell'
  | 'location'
  | 'star'
  | 'chevronRight'
  | 'chevronLeft'
  | 'home'
  | 'calendar'
  | 'user'
  | 'card'
  | 'chat'
  | 'info'
  | 'logout'
  | 'edit';

interface UiIconProps {
  name: UiIconName;
  size?: number;
  color?: string;
  /** Fill the shape (used by 'star'). */
  filled?: boolean;
}

/** Small line/solid UI glyphs used around the app chrome. */
export const UiIcon: React.FC<UiIconProps> = ({
  name,
  size = 22,
  color = colors.text,
  filled = false,
}) => {
  const common = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'search' && (
        <>
          <Circle cx="11" cy="11" r="7" {...common} />
          <Line x1="16.5" y1="16.5" x2="21" y2="21" {...common} />
        </>
      )}
      {name === 'bell' && (
        <>
          <Path
            d="M18 8 a6 6 0 0 0 -12 0 c0 7 -3 9 -3 9 h18 s-3 -2 -3 -9"
            {...common}
          />
          <Path d="M10.5 21 a2 2 0 0 0 3 0" {...common} />
        </>
      )}
      {name === 'location' && (
        <>
          <Path
            d="M12 21 c5 -5 7 -8 7 -11 a7 7 0 0 0 -14 0 c0 3 2 6 7 11 Z"
            {...common}
          />
          <Circle cx="12" cy="10" r="2.5" {...common} />
        </>
      )}
      {name === 'star' && (
        <Path
          d="M12 3 l2.6 5.6 6.1 .7 -4.5 4.1 1.2 6 -5.4 -3 -5.4 3 1.2 -6 -4.5 -4.1 6.1 -.7 Z"
          stroke={color}
          strokeWidth={1.6}
          strokeLinejoin="round"
          fill={filled ? color : 'none'}
        />
      )}
      {name === 'chevronRight' && (
        <Polyline points="9 6 15 12 9 18" {...common} />
      )}
      {name === 'chevronLeft' && (
        <Polyline points="15 6 9 12 15 18" {...common} />
      )}
      {name === 'home' && (
        <>
          <Path d="M4 11 L12 4 L20 11" {...common} />
          <Path d="M6 10 V20 H18 V10" {...common} />
          <Path d="M10 20 V14 H14 V20" {...common} />
        </>
      )}
      {name === 'calendar' && (
        <>
          <Rect x="3.5" y="5" width="17" height="16" rx="2.5" {...common} />
          <Line x1="3.5" y1="9.5" x2="20.5" y2="9.5" {...common} />
          <Line x1="8" y1="3" x2="8" y2="6.5" {...common} />
          <Line x1="16" y1="3" x2="16" y2="6.5" {...common} />
        </>
      )}
      {name === 'user' && (
        <>
          <Circle cx="12" cy="8" r="3.6" {...common} />
          <Path d="M5 20 c0 -4 3.4 -6 7 -6 s7 2 7 6" {...common} />
        </>
      )}
      {name === 'card' && (
        <>
          <Rect x="3" y="6" width="18" height="12" rx="2.5" {...common} />
          <Line x1="3" y1="10" x2="21" y2="10" {...common} />
          <Line x1="7" y1="14.5" x2="12" y2="14.5" {...common} />
        </>
      )}
      {name === 'chat' && (
        <Path
          d="M20 4 H4 a1.5 1.5 0 0 0 -1.5 1.5 v9 a1.5 1.5 0 0 0 1.5 1.5 h3 v3 l4 -3 h9 a1.5 1.5 0 0 0 1.5 -1.5 V5.5 A1.5 1.5 0 0 0 20 4 Z"
          {...common}
        />
      )}
      {name === 'info' && (
        <>
          <Circle cx="12" cy="12" r="9" {...common} />
          <Line x1="12" y1="11" x2="12" y2="16.5" {...common} />
          <Line x1="12" y1="7.6" x2="12.01" y2="7.6" {...common} strokeWidth={2.4} />
        </>
      )}
      {name === 'logout' && (
        <>
          <Path d="M14 4 H6 a2 2 0 0 0 -2 2 v12 a2 2 0 0 0 2 2 h8" {...common} />
          <Polyline points="17 8 21 12 17 16" {...common} />
          <Line x1="21" y1="12" x2="9" y2="12" {...common} />
        </>
      )}
      {name === 'edit' && (
        <>
          <Path d="M16 4 l4 4 L8 20 H4 V16 Z" {...common} />
          <Line x1="13.5" y1="6.5" x2="17.5" y2="10.5" {...common} />
        </>
      )}
    </Svg>
  );
};
