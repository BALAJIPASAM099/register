import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, Button } from '@/components/common';
import { Spacer, ScreenHeader } from '@/components/layout';
import { CategoryIcon, UiIcon } from '@/components/icons';
import { getServiceById, getProfessionalById } from '@/constants';
import { addBooking } from '@/store/bookings';
import { formatCurrency, getInitials } from '@/utils';
import { colors, radius, spacing, shadows } from '@/theme';

const TIME_SLOTS = [
  '09:00 AM',
  '11:00 AM',
  '01:00 PM',
  '03:00 PM',
  '05:00 PM',
  '07:00 PM',
];

export default function ScheduleScreen() {
  const router = useRouter();
  const { serviceId, workerId } = useLocalSearchParams<{
    serviceId: string;
    workerId?: string;
  }>();

  const service = serviceId ? getServiceById(serviceId) : undefined;
  const pro = workerId ? getProfessionalById(workerId) : undefined;

  const [dayIndex, setDayIndex] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);

  const days = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 5 }).map((_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const weekday =
        i === 0
          ? 'Today'
          : i === 1
            ? 'Tomorrow'
            : d.toLocaleDateString('en-IN', { weekday: 'short' });
      const label =
        i < 2
          ? weekday
          : d.toLocaleDateString('en-IN', {
              weekday: 'short',
              day: '2-digit',
              month: 'short',
            });
      return { key: `d${i}`, weekday, dayNum: d.getDate(), label };
    });
  }, []);

  if (!service) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Schedule" />
        <View style={styles.missing}>
          <Text variant="body" color="textSecondary">
            This service is no longer available.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const canConfirm = dayIndex !== null && time !== null;

  const onConfirm = () => {
    if (dayIndex === null || !time) return;
    const day = days[dayIndex];
    addBooking({
      serviceId: service.id,
      title: service.title,
      category: service.category,
      icon: service.icon,
      tint: service.tint,
      workerName: pro?.name ?? 'HomeHelp Pro',
      dateLabel: day.label,
      timeLabel: time,
      price: service.price,
    });
    router.replace({
      pathname: '/book/success',
      params: {
        title: service.title,
        date: day.label,
        time,
        worker: pro?.name ?? 'A HomeHelp pro',
      },
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Schedule visit" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.summary}>
          <View style={[styles.thumb, { backgroundColor: service.tint }]}>
            <CategoryIcon name={service.icon} size={28} color={colors.primary} />
          </View>
          <View style={styles.summaryBody}>
            <Text variant="subtitle" numberOfLines={1}>
              {service.title}
            </Text>
            {pro ? (
              <View style={styles.metaRow}>
                <UiIcon name="user" size={13} color={colors.textMuted} />
                <Text variant="caption" color="textSecondary">
                  {pro.name} · ⭐ {pro.rating.toFixed(1)}
                </Text>
              </View>
            ) : null}
          </View>
          <Text variant="subtitle" color="primary">
            {formatCurrency(service.price)}
          </Text>
        </View>

        <Spacer size="xl" />
        <Text variant="h3">Select a date</Text>
        <Spacer size="md" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dayRow}
        >
          {days.map((d, i) => {
            const active = dayIndex === i;
            return (
              <Pressable
                key={d.key}
                onPress={() => setDayIndex(i)}
                style={[styles.dayChip, active && styles.chipActive]}
              >
                <Text
                  variant="caption"
                  style={{ color: active ? colors.textInverse : colors.textSecondary }}
                >
                  {d.weekday}
                </Text>
                <Text
                  variant="h3"
                  style={{ color: active ? colors.textInverse : colors.text }}
                >
                  {d.dayNum}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Spacer size="xl" />
        <Text variant="h3">Select a time</Text>
        <Spacer size="md" />
        <View style={styles.slots}>
          {TIME_SLOTS.map((slot) => {
            const active = time === slot;
            return (
              <Pressable
                key={slot}
                onPress={() => setTime(slot)}
                style={[styles.slot, active && styles.chipActive]}
              >
                <Text
                  variant="bodySmall"
                  style={{ color: active ? colors.textInverse : colors.text }}
                >
                  {slot}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Spacer size="xl" />
        <Text variant="h3">Address</Text>
        <Spacer size="md" />
        <View style={styles.addressCard}>
          <UiIcon name="location" size={20} color={colors.primary} />
          <View style={styles.addressBody}>
            <Text variant="subtitle">Home</Text>
            <Text variant="caption" color="textSecondary">
              Hyderabad, Telangana
            </Text>
          </View>
        </View>

        <Spacer size="xxl" />
      </ScrollView>

      {/* Footer CTA */}
      <View style={styles.footer}>
        <Button
          label={canConfirm ? 'Confirm booking' : 'Select date & time'}
          onPress={onConfirm}
          fullWidth
          disabled={!canConfirm}
        />
      </View>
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
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summary: {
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
  thumb: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryBody: {
    flex: 1,
    gap: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dayRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  dayChip: {
    width: 64,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    gap: 2,
  },
  slots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  slot: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  addressBody: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
