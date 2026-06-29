import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { colors, textVariants, TextVariant, ColorName } from '@/theme';

export interface TextProps extends RNTextProps {
  /** Typographic variant from the design system. Defaults to "body". */
  variant?: TextVariant;
  /** Color token name from the theme. Defaults to "text". */
  color?: ColorName;
  /** Text alignment shortcut. */
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

/**
 * Themed text component. Always prefer this over the raw RN <Text> so
 * typography and colors stay consistent.
 */
export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color = 'text',
  align,
  style,
  children,
  ...rest
}) => {
  return (
    <RNText
      style={[
        textVariants[variant],
        { color: colors[color] },
        align ? { textAlign: align } : null,
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
};
