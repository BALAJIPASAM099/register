import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors, radius } from '@/theme';

interface PaginatorProps {
  count: number;
  scrollX: Animated.Value;
  width: number;
}

/** Animated progress dots — the active dot stretches into a pill. */
export const Paginator: React.FC<PaginatorProps> = ({
  count,
  scrollX,
  width,
}) => {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, i) => {
        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [8, 26, 8],
          extrapolate: 'clamp',
        });
        const opacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.3, 1, 0.3],
          extrapolate: 'clamp',
        });
        const backgroundColor = scrollX.interpolate({
          inputRange,
          outputRange: [colors.gray300, colors.primary, colors.gray300],
          extrapolate: 'clamp',
        });

        return (
          <Animated.View
            key={i}
            style={[styles.dot, { width: dotWidth, opacity, backgroundColor }]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: radius.pill,
  },
});
