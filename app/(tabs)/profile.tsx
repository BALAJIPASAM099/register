import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Text } from '@/components/common';
import { Spacer } from '@/components/layout';
import { UiIcon, type UiIconName } from '@/components/icons';
import { getInitials } from '@/utils';
import { colors, radius, spacing, shadows } from '@/theme';

// Sample signed-in user — replace with real profile data.
const USER = {
  name: 'Priya Sharma',
  phone: '+91 98765 43210',
  email: 'priya.sharma@example.com',
};

interface MenuRow {
  key: string;
  label: string;
  icon: UiIconName;
}

const MENU: MenuRow[] = [
  { key: 'edit', label: 'Edit profile', icon: 'edit' },
  { key: 'addresses', label: 'My addresses', icon: 'location' },
  { key: 'payments', label: 'Payment methods', icon: 'card' },
  { key: 'notifications', label: 'Notifications', icon: 'bell' },
  { key: 'help', label: 'Help & support', icon: 'chat' },
  { key: 'about', label: 'About HomeHelp', icon: 'info' },
];

export default function ProfileScreen() {
  const router = useRouter();

  const onLogout = () => {
    // TODO: clear the stored session before leaving.
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="h1">Profile</Text>
        <Spacer size="xl" />

        {/* Profile header card */}
        <View style={styles.headerCard}>
          <View style={styles.avatar}>
            <Text variant="h2" color="textInverse">
              {getInitials(USER.name)}
            </Text>
          </View>
          <View style={styles.headerInfo}>
            <Text variant="h3" numberOfLines={1}>
              {USER.name}
            </Text>
            <Text variant="bodySmall" color="textSecondary">
              {USER.phone}
            </Text>
            <Text variant="bodySmall" color="textMuted" numberOfLines={1}>
              {USER.email}
            </Text>
          </View>
        </View>

        <Spacer size="xl" />

        {/* Menu */}
        <View style={styles.menu}>
          {MENU.map((row, i) => (
            <Pressable
              key={row.key}
              accessibilityRole="button"
              onPress={() =>
                router.push({
                  pathname: '/menu/[slug]',
                  params: { slug: row.key, title: row.label },
                })
              }
              style={({ pressed }) => [
                styles.row,
                i < MENU.length - 1 && styles.rowDivider,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.rowIcon}>
                <UiIcon name={row.icon} size={20} color={colors.primary} />
              </View>
              <Text variant="body" color="text" style={styles.rowLabel}>
                {row.label}
              </Text>
              <UiIcon name="chevronRight" size={18} color={colors.textMuted} />
            </Pressable>
          ))}
        </View>

        <Spacer size="xl" />

        {/* Logout */}
        <Pressable
          onPress={onLogout}
          accessibilityRole="button"
          style={({ pressed }) => [styles.logout, pressed && styles.pressed]}
        >
          <UiIcon name="logout" size={20} color={colors.error} />
          <Text variant="button" style={{ color: colors.error }}>
            Log out
          </Text>
        </Pressable>

        <Spacer size="lg" />
        <Text variant="caption" color="textMuted" align="center">
          HomeHelp · v1.0.0
        </Text>
        <Spacer size="xxl" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.sm,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
    gap: 2,
  },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.error,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.6,
  },
});
