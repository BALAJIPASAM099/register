import { useCallback, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Text, Button } from '@/components/common';
import {
  OnboardingSlide,
  Paginator,
  type OnboardingSlideData,
} from '@/components/onboarding';
import {
  BookServicesIllustration,
  VerifiedProsIllustration,
  ScheduleIllustration,
} from '@/components/illustrations';
import { colors, spacing } from '@/theme';

const SLIDES: OnboardingSlideData[] = [
  {
    key: 'book',
    title: 'Help, right at home',
    description:
      'Browse trusted cleaning, repairs, and more — and book the right pro for your home in just a few taps.',
    Illustration: BookServicesIllustration,
  },
  {
    key: 'verified',
    title: 'Verified professionals',
    description:
      'Every HomeHelp pro is background-checked and rated, so you always know exactly who you’re letting in.',
    Illustration: VerifiedProsIllustration,
  },
  {
    key: 'schedule',
    title: 'On your schedule',
    description:
      'Pick a time that works for you, track your booking in real time, and relax while we handle the rest.',
    Illustration: ScheduleIllustration,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList<OnboardingSlideData>>(null);
  const [index, setIndex] = useState(0);

  const isLast = index === SLIDES.length - 1;

  const finish = useCallback(() => {
    // TODO: persist STORAGE_KEYS.onboardingComplete once storage is wired up.
    router.replace('/login');
  }, [router]);

  const goNext = useCallback(() => {
    if (isLast) {
      finish();
      return;
    }
    listRef.current?.scrollToOffset({
      offset: (index + 1) * width,
      animated: true,
    });
  }, [index, isLast, width, finish]);

  // JS driver (not native): the Paginator animates layout props (width,
  // backgroundColor) which the native animated module doesn't support.
  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false },
  );

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
    },
    [width],
  );

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.lg },
      ]}
    >
      <StatusBar style="dark" />

      {/* Skip — hidden on the last slide */}
      <View style={styles.header}>
        {!isLast && (
          <Pressable
            onPress={finish}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
          >
            <Text variant="button" color="textSecondary">
              Skip
            </Text>
          </Pressable>
        )}
      </View>

      <Animated.FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => (item as OnboardingSlideData).key}
        renderItem={({ item, index: i }) => (
          <OnboardingSlide
            item={item as OnboardingSlideData}
            index={i}
            scrollX={scrollX}
            width={width}
          />
        )}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onMomentumScrollEnd}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
      />

      {/* Footer */}
      <View style={styles.footer}>
        {isLast ? (
          <View style={styles.lastFooter}>
            <Paginator count={SLIDES.length} scrollX={scrollX} width={width} />
            <Button
              label="Get Started"
              onPress={finish}
              fullWidth
              style={styles.getStarted}
            />
          </View>
        ) : (
          <View style={styles.row}>
            <Paginator count={SLIDES.length} scrollX={scrollX} width={width} />
            <Button label="Next" onPress={goNext} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 44,
    paddingHorizontal: spacing.lg,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastFooter: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  getStarted: {
    marginTop: spacing.xs,
  },
});
