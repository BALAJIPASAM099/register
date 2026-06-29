import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from '@/components/common';
import { Spacer, ScreenHeader } from '@/components/layout';
import { CategoryIcon, UiIcon } from '@/components/icons';
import {
  getServiceById,
  PROFESSIONALS,
  type Professional,
} from '@/constants';
import { formatCurrency, getInitials } from '@/utils';
import { colors, radius, spacing, shadows } from '@/theme';

export default function ServiceDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const service = id ? getServiceById(id) : undefined;

  if (!service) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Service" />
        <View style={styles.missing}>
          <Text variant="body" color="textSecondary">
            This service is no longer available.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const selectPro = (pro: Professional) =>
    router.push({
      pathname: '/book/schedule',
      params: { serviceId: service.id, workerId: pro.id },
    });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title={service.category} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={[styles.heroIcon, { backgroundColor: service.tint }]}>
            <CategoryIcon name={service.icon} size={40} color={colors.primary} />
          </View>
          <Text variant="h2">{service.title}</Text>
          <View style={styles.metaRow}>
            <UiIcon name="star" size={15} color={colors.warning} filled />
            <Text variant="bodySmall" color="textSecondary">
              {service.rating.toFixed(1)} · {service.durationMinutes} min
            </Text>
          </View>
          <Text variant="h3" color="primary" style={styles.price}>
            {formatCurrency(service.price)}
            <Text variant="bodySmall" color="textMuted">
              {'  onwards'}
            </Text>
          </Text>
        </View>

        <Spacer size="xl" />
        <Text variant="h3">About this service</Text>
        <Spacer size="sm" />
        <Text variant="body" color="textSecondary">
          {service.description}
        </Text>

        <Spacer size="xl" />
        <Text variant="h3">What’s included</Text>
        <Spacer size="sm" />
        <View style={styles.includes}>
          {service.includes.map((item) => (
            <View key={item} style={styles.includeRow}>
              <View style={styles.tick}>
                <Text style={styles.tickMark}>✓</Text>
              </View>
              <Text variant="body" color="textSecondary" style={styles.includeText}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        <Spacer size="xl" />
        <Text variant="h3">Choose a professional</Text>
        <Spacer size="sm" />
        <View style={styles.pros}>
          {PROFESSIONALS.map((pro) => (
            <Pressable
              key={pro.id}
              accessibilityRole="button"
              onPress={() => selectPro(pro)}
              style={({ pressed }) => [styles.proCard, pressed && styles.pressed]}
            >
              <View style={styles.avatar}>
                <Text variant="subtitle" color="textInverse">
                  {getInitials(pro.name)}
                </Text>
              </View>
              <View style={styles.proBody}>
                <Text variant="subtitle" color="text">
                  {pro.name}
                </Text>
                <View style={styles.metaRow}>
                  <UiIcon name="star" size={13} color={colors.warning} filled />
                  <Text variant="caption" color="textSecondary">
                    {pro.rating.toFixed(1)} · {pro.jobsDone}+ jobs · {pro.years} yrs
                  </Text>
                </View>
              </View>
              <View style={styles.selectBtn}>
                <Text variant="button" color="primary">
                  Select
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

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
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  heroIcon: {
    width: 88,
    height: 88,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    marginTop: spacing.xs,
  },
  includes: {
    gap: spacing.sm,
  },
  includeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  tick: {
    width: 20,
    height: 20,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickMark: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  includeText: {
    flex: 1,
  },
  pros: {
    gap: spacing.md,
  },
  proCard: {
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
    opacity: 0.8,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proBody: {
    flex: 1,
    gap: 2,
  },
  selectBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.primary,
  },
});
