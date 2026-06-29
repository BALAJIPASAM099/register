import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Text } from '@/components/common';
import { colors, radius, spacing, shadows } from '@/theme';

interface PromoBannerProps {
  title?: string;
  subtitle?: string;
}

/**
 * Brand-colored promotional banner. Decorative circles are drawn with SVG so
 * we get a premium look without an image asset or a gradient dependency.
 */
export const PromoBanner: React.FC<PromoBannerProps> = ({
  title = '20% off your first booking',
  subtitle = 'Use code HOME20 at checkout',
}) => (
  <View style={styles.banner}>
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Circle cx="92%" cy="12%" r="46" fill={colors.primaryLight} opacity={0.35} />
      <Circle cx="78%" cy="118%" r="60" fill={colors.primaryDark} opacity={0.4} />
    </Svg>

    <View style={styles.content}>
      <Text variant="h3" color="textInverse">
        {title}
      </Text>
      <Text variant="bodySmall" color="primarySurface" style={styles.subtitle}>
        {subtitle}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.xl,
    backgroundColor: colors.primary,
    overflow: 'hidden',
    minHeight: 110,
    justifyContent: 'center',
    ...shadows.md,
  },
  content: {
    padding: spacing.lg,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
});
