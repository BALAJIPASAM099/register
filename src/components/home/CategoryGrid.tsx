import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CategoryIcon } from '@/components/icons';
import { Text } from '@/components/common';
import { colors, radius, spacing } from '@/theme';
import type { ServiceCategory } from '@/constants';

interface CategoryGridProps {
  categories: ServiceCategory[];
  onSelect?: (category: ServiceCategory) => void;
  /** Columns per row. Defaults to 4. */
  columns?: number;
}

/** Responsive grid of service categories (branded icon tile + label). */
export const CategoryGrid: React.FC<CategoryGridProps> = ({
  categories,
  onSelect,
  columns = 4,
}) => {
  const width = `${100 / columns}%` as const;

  return (
    <View style={styles.grid}>
      {categories.map((category) => (
        <Pressable
          key={category.id}
          onPress={() => onSelect?.(category)}
          accessibilityRole="button"
          accessibilityLabel={category.name}
          style={({ pressed }) => [
            styles.item,
            { width },
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.badge, { backgroundColor: category.tint }]}>
            <CategoryIcon name={category.icon} size={28} color={colors.primary} />
          </View>
          <Text variant="caption" color="textSecondary" align="center" numberOfLines={1}>
            {category.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.lg,
  },
  item: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
});
