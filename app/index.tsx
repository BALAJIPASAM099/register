import { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text } from '@/components/common';
import { APP_NAME } from '@/constants';
import { colors, radius, spacing, shadows } from '@/theme';

/** Total time the splash stays on screen before navigating to onboarding. */
const SPLASH_DURATION_MS = 2000;
const FADE_IN_MS = 700;
const FADE_OUT_MS = 350;

/**
 * Premium animated splash screen.
 *
 * - Brand-colored full-bleed background
 * - Centered logo + app name with a smooth fade + subtle scale-in
 * - Gently fades out and auto-navigates to /onboarding after 2 seconds
 */
export default function SplashScreen() {
  const router = useRouter();
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Fade + scale the content in.
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: FADE_IN_MS,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // After the hold, fade out then replace the route so the splash can't
    // be returned to with the back gesture.
    const timer = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_OUT_MS,
        useNativeDriver: true,
      }).start(() => router.replace('/onboarding'));
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, [opacity, scale, router]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Animated.View
        style={[styles.content, { opacity, transform: [{ scale }] }]}
      >
        <View style={styles.logoWrap}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel={`${APP_NAME} logo`}
          />
        </View>

        <Text variant="display" color="textInverse" align="center" style={styles.title}>
          {APP_NAME}
        </Text>
        <Text variant="subtitle" color="primarySurface" align="center">
          Home services, simplified
        </Text>
      </Animated.View>
    </View>
  );
}

const LOGO_SIZE = 132;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoWrap: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    ...shadows.lg,
  },
  logo: {
    width: LOGO_SIZE * 0.62,
    height: LOGO_SIZE * 0.62,
  },
  title: {
    marginBottom: spacing.xs,
  },
});
