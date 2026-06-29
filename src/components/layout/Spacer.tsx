import React from 'react';
import { View } from 'react-native';
import { spacing } from '@/theme';

export interface SpacerProps {
  /** Size from the spacing scale. Defaults to "md". */
  size?: keyof typeof spacing;
  /** Lay out space horizontally instead of vertically. */
  horizontal?: boolean;
}

/** Flexible empty space between elements, using the spacing scale. */
export const Spacer: React.FC<SpacerProps> = ({
  size = 'md',
  horizontal = false,
}) => (
  <View
    style={horizontal ? { width: spacing[size] } : { height: spacing[size] }}
  />
);
