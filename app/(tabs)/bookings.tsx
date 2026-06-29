import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Text } from '@/components/common';
import { Spacer } from '@/components/layout';
import { CategoryIcon } from '@/components/icons';
import { formatCurrency } from '@/utils';
import { useBookings, type BookingStatus } from '@/store/bookings';
import { colors, radius, spacing, shadows } from '@/theme';

const STATUS_STYLE: Record<
  BookingStatus,
  { label: string; color: string; bg: string }
> = {
  confirmed: { label: 'Confirmed', color: colors.success, bg: '#E9F6EA' },
  pending: { label: 'Pending', color: colors.warning, bg: '#FCF3E0' },
  completed: { label: 'Completed', color: colors.textSecondary, bg: colors.gray100 },
};

export default function BookingsScreen() {
  const router = useRouter();
  const bookings = useBookings();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="h1">My Bookings</Text>
        <Spacer size="xl" />

        {bookings.length === 0 ? (
          <View style={styles.empty}>
            <Text variant="subtitle" color="textSecondary" align="center">
              No bookings yet
            </Text>
            <Text variant="body" color="textMuted" align="center">
              Book a service from the Home tab and it’ll appear here.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {bookings.map((b) => {
              const status = STATUS_STYLE[b.status];
              return (
                <Pressable
                  key={b.id}
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: '/service/[id]',
                      params: { id: b.serviceId },
                    })
                  }
                  style={({ pressed }) => [styles.card, pressed && styles.pressed]}
                >
                  <View style={styles.cardTop}>
                    <View style={[styles.thumb, { backgroundColor: b.tint }]}>
                      <CategoryIcon name={b.icon} size={28} color={colors.primary} />
                    </View>
                    <View style={styles.cardBody}>
                      <Text variant="caption" color="textMuted">
                        {b.category}
                      </Text>
                      <Text variant="subtitle" color="text" numberOfLines={1}>
                        {b.title}
                      </Text>
                      <Text variant="caption" color="textSecondary">
                        {b.dateLabel} · {b.timeLabel} · {b.workerName}
                      </Text>
                    </View>
                    <View style={[styles.badge, { backgroundColor: status.bg }]}>
                      <Text variant="caption" style={{ color: status.color }}>
                        {status.label}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardFooter}>
                    <Text variant="bodySmall" color="textSecondary">
                      Total
                    </Text>
                    <Text variant="subtitle" color="text">
                      {formatCurrency(b.price)}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        <Spacer size="xxl" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  list: {
    gap: spacing.md,
  },
  card: {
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
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
    gap: 2,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
    marginTop: spacing.md,
    paddingTop: spacing.md,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xxxl,
  },
});
