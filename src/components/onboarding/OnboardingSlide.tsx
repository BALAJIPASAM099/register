import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Text } from '@/components/common';
import { spacing } from '@/theme';
import type { OnboardingSlideData } from './types';

interface OnboardingSlideProps {
  item: OnboardingSlideData;
  index: number;
  scrollX: Animated.Value;
  width: number;
}

/**
 * One full-width onboarding page. The illustration parallax-slides and fades
 * relative to the horizontal scroll position for a premium, layered feel.
 */
export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  item,
  index,
  scrollX,
  width,
}) => {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

  const illustrationStyle = {
    opacity: scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    }),
    transform: [
      {
        translateX: scrollX.interpolate({
          inputRange,
          outputRange: [width * 0.25, 0, -width * 0.25],
          extrapolate: 'clamp',
        }),
      },
      {
        scale: scrollX.interpolate({
          inputRange,
          outputRange: [0.85, 1, 0.85],
          extrapolate: 'clamp',
        }),
      },
    ],
  };

  const textStyle = {
    opacity: scrollX.interpolate({
      inputRange,
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    }),
    transform: [
      {
        translateY: scrollX.interpolate({
          inputRange,
          outputRange: [24, 0, 24],
          extrapolate: 'clamp',
        }),
      },
    ],
  };

  const { Illustration } = item;
  const illustrationWidth = Math.min(width * 0.74, 300);

  return (
    <View style={[styles.page, { width }]}>
      <Animated.View style={[styles.illustration, illustrationStyle]}>
        <Illustration width={illustrationWidth} />
      </Animated.View>

      <Animated.View style={[styles.textBlock, textStyle]}>
        <Text variant="h1" align="center" color="text">
          {item.title}
        </Text>
        <Text
          variant="body"
          align="center"
          color="textSecondary"
          style={styles.description}
        >
          {item.description}
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxxl,
  },
  textBlock: {
    alignItems: 'center',
  },
  description: {
    marginTop: spacing.md,
    maxWidth: 320,
  },
});
