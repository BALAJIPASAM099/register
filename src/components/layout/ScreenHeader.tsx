import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { UiIcon } from '@/components/icons';
import { Text } from '@/components/common';
import { colors, radius, spacing } from '@/theme';

interface ScreenHeaderProps {
  title: string;
  /** Optional element rendered on the right (e.g. an action button). */
  right?: React.ReactNode;
}

/** Simple top app bar with a back button and centered-left title. */
export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, right }) => {
  const router = useRouter();

  return (
    <View style={styles.header}>
      <Pressable
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={({ pressed }) => [styles.back, pressed && styles.pressed]}
      >
        <UiIcon name="chevronLeft" size={22} color={colors.text} />
      </Pressable>

      <Text variant="h3" numberOfLines={1} style={styles.title}>
        {title}
      </Text>

      <View style={styles.right}>{right}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
  },
  right: {
    minWidth: 40,
    alignItems: 'flex-end',
  },
  pressed: {
    opacity: 0.6,
  },
});
