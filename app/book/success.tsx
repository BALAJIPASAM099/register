import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { Text, Button } from '@/components/common';
import { Spacer } from '@/components/layout';
import { colors, radius, spacing, shadows } from '@/theme';

export default function BookingSuccessScreen() {
  const router = useRouter();
  const { title, date, time, worker } = useLocalSearchParams<{
    title?: string;
    date?: string;
    time?: string;
    worker?: string;
  }>();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <View style={styles.body}>
        <Svg width={120} height={120} viewBox="0 0 120 120" fill="none">
          <Circle cx="60" cy="60" r="54" fill={colors.primarySurface} />
          <Circle cx="60" cy="60" r="38" fill={colors.primary} />
          <Path
            d="M45 61 l11 11 l21 -24"
            stroke={colors.white}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>

        <Spacer size="xl" />
        <Text variant="h1" align="center">
          Booking confirmed!
        </Text>
        <Spacer size="sm" />
        <Text variant="body" color="textSecondary" align="center" style={styles.sub}>
          Your service is booked. You’ll get a reminder before the visit.
        </Text>

        <Spacer size="xl" />
        <View style={styles.card}>
          <Row label="Service" value={title ?? '—'} />
          <Divider />
          <Row label="Professional" value={worker ?? '—'} />
          <Divider />
          <Row label="When" value={`${date ?? ''}  ·  ${time ?? ''}`} />
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          label="View my bookings"
          onPress={() => router.replace('/bookings')}
          fullWidth
        />
        <Spacer size="sm" />
        <Button
          label="Back to home"
          variant="ghost"
          onPress={() => router.replace('/home')}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text variant="bodySmall" color="textMuted">
        {label}
      </Text>
      <Text variant="subtitle" color="text" style={styles.rowValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  sub: {
    maxWidth: 320,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
    paddingVertical: spacing.sm,
  },
  rowValue: {
    flex: 1,
    textAlign: 'right',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
});
