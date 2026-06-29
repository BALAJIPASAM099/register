import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '@/theme';

/**
 * Root layout. Defines the app-wide navigation stack. Headers are hidden by
 * default — screens opt in individually as they're added.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="verify-otp" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="category/[slug]" />
        <Stack.Screen name="service/[id]" />
        <Stack.Screen name="book/schedule" />
        <Stack.Screen name="book/success" />
        <Stack.Screen name="menu/[slug]" />
      </Stack>
    </SafeAreaProvider>
  );
}
