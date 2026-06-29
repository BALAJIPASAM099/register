import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';

export interface DividerProps {
  /** Vertical space above and below the line. Defaults to "md". */
  spacingY?: keyof typeof spacing;
}

/** Thin horizontal rule for separating content. */
export const Divider: React.FC<DividerProps> = ({ spacingY = 'md' }) => (
  <View style={[styles.divider, { marginVertical: spacing[spacingY] }]} />
);

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
    width: '100%',
  },
});
