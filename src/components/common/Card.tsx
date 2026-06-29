import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius, spacing, shadows, ShadowKey } from '@/theme';

export interface CardProps extends ViewProps {
  /** Elevation preset from the theme. Defaults to "sm". */
  elevation?: ShadowKey;
  /** Inner padding from the spacing scale. Defaults to "lg". */
  padding?: keyof typeof spacing;
}

/** Surface container with rounded corners and a subtle shadow. */
export const Card: React.FC<CardProps> = ({
  elevation = 'sm',
  padding = 'lg',
  style,
  children,
  ...rest
}) => {
  return (
    <View
      style={[
        styles.card,
        shadows[elevation],
        { padding: spacing[padding] },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
});
