import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  ViewStyle,
  ScrollView,
} from 'react-native';
import { colors, spacing } from '@/theme';

export interface ContainerProps {
  children: React.ReactNode;
  /** Wrap content in a ScrollView. Defaults to false. */
  scrollable?: boolean;
  /** Apply default horizontal screen padding. Defaults to true. */
  padded?: boolean;
  /** Background color token. Defaults to "background". */
  backgroundColor?: keyof typeof colors;
  style?: ViewStyle;
}

/**
 * Safe-area screen container. This is a *layout primitive*, not an app
 * screen — it provides consistent edge insets, padding, and an optional
 * scroll wrapper for whatever content is placed inside it.
 *
 * Uses RN's built-in SafeAreaView to avoid extra dependencies. Swap to
 * react-native-safe-area-context later for full cross-platform inset support.
 */
export const Container: React.FC<ContainerProps> = ({
  children,
  scrollable = false,
  padded = true,
  backgroundColor = 'background',
  style,
}) => {
  const innerStyle = [padded && styles.padded, style];

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors[backgroundColor] }]}
    >
      {scrollable ? (
        <ScrollView
          contentContainerStyle={[styles.scrollContent, innerStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, innerStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
