import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { UiIcon } from '@/components/icons';
import { colors, radius, spacing } from '@/theme';
import { Text } from '@/components/common';

interface SearchBarProps {
  placeholder?: string;
  onPress?: () => void;
}

/**
 * Tappable search field for the home screen. Presented as a button (not a
 * live input) so tapping can route to a dedicated search screen later.
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search for a service',
  onPress,
}) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="search"
    style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
  >
    <UiIcon name="search" size={20} color={colors.textMuted} />
    <Text variant="body" color="textMuted" style={styles.text}>
      {placeholder}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 50,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    flex: 1,
  },
});
