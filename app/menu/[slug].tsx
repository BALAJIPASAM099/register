import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { Text } from '@/components/common';
import { Spacer, ScreenHeader } from '@/components/layout';
import { colors, spacing } from '@/theme';

/**
 * Generic "coming soon" screen used for routes that aren't built out yet
 * (profile menu items, service details, search, etc.). The visible title is
 * passed via the `title` param.
 */
export default function MenuPlaceholderScreen() {
  const { title } = useLocalSearchParams<{ title?: string }>();
  const heading = title ?? 'Coming soon';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title={heading} />

      <View style={styles.body}>
        <Svg width={120} height={120} viewBox="0 0 120 120" fill="none">
          <Circle cx="60" cy="60" r="52" fill={colors.primarySurface} />
          <Path
            d="M42 64 l12 12 l26 -30"
            stroke={colors.primary}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>

        <Spacer size="xl" />
        <Text variant="h2" align="center">
          {heading}
        </Text>
        <Spacer size="sm" />
        <Text variant="body" color="textSecondary" align="center" style={styles.text}>
          This screen is coming soon. The navigation and layout are wired up —
          content will be added next.
        </Text>
      </View>
    </SafeAreaView>
  );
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
  text: {
    maxWidth: 320,
  },
});
