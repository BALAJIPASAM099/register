import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CategoryIcon, UiIcon } from '@/components/icons';
import { Text } from '@/components/common';
import { colors, radius, spacing, shadows } from '@/theme';
import { formatCurrency } from '@/utils';
import type { PopularService } from '@/constants';

interface ServiceCardProps {
  service: PopularService;
  onPress?: (service: PopularService) => void;
}

/** Horizontal card for a popular/featured service. */
export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onPress,
}) => (
  <Pressable
    onPress={() => onPress?.(service)}
    accessibilityRole="button"
    style={({ pressed }) => [styles.card, pressed && styles.pressed]}
  >
    <View style={[styles.thumb, { backgroundColor: service.tint }]}>
      <CategoryIcon name={service.icon} size={32} color={colors.primary} />
    </View>

    <View style={styles.body}>
      <Text variant="caption" color="textMuted">
        {service.category}
      </Text>
      <Text variant="subtitle" color="text" numberOfLines={1}>
        {service.title}
      </Text>

      <View style={styles.metaRow}>
        <UiIcon name="star" size={14} color={colors.warning} filled />
        <Text variant="caption" color="textSecondary">
          {service.rating.toFixed(1)}
        </Text>
        <Text variant="caption" color="textMuted">
          {'  ·  '}
          {service.durationMinutes} min
        </Text>
      </View>
    </View>

    <View style={styles.priceCol}>
      <Text variant="subtitle" color="primary">
        {formatCurrency(service.price)}
      </Text>
      <Text variant="caption" color="textMuted">
        onwards
      </Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.md,
    ...shadows.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  priceCol: {
    alignItems: 'flex-end',
  },
});
