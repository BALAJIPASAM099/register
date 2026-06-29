import { Tabs } from 'expo-router';
import { Platform, type ColorValue } from 'react-native';
import { UiIcon, type UiIconName } from '@/components/icons';
import { colors, fontWeights } from '@/theme';

const tabIcon =
  (name: UiIconName) =>
  ({ color }: { color: ColorValue; focused: boolean; size: number }) => (
    <UiIcon name={name} color={color as string} size={24} />
  );

/**
 * Bottom tab navigator for the authenticated area of the app.
 * The `(tabs)` group keeps the URL clean — screens stay at /home,
 * /bookings, /profile.
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingTop: 6,
          height: Platform.OS === 'ios' ? 86 : 64,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: fontWeights.semibold,
          marginBottom: Platform.OS === 'ios' ? 0 : 6,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{ title: 'Home', tabBarIcon: tabIcon('home') }}
      />
      <Tabs.Screen
        name="bookings"
        options={{ title: 'Bookings', tabBarIcon: tabIcon('calendar') }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: tabIcon('user') }}
      />
    </Tabs>
  );
}
