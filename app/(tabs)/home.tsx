import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Text } from '@/components/common';
import { Spacer } from '@/components/layout';
import { UiIcon } from '@/components/icons';
import {
  SearchBar,
  CategoryGrid,
  ServiceCard,
  PromoBanner,
} from '@/components/home';
import {
  SERVICE_CATEGORIES,
  POPULAR_SERVICES,
  type ServiceCategory,
  type PopularService,
} from '@/constants';
import { colors, radius, spacing } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();

  const openPlaceholder = (title: string, slug = 'screen') =>
    router.push({ pathname: '/menu/[slug]', params: { slug, title } });

  const openCategory = (category: ServiceCategory) => {
    if (category.id === 'more') {
      openPlaceholder('All Categories', 'all-categories');
      return;
    }
    router.push({ pathname: '/category/[slug]', params: { slug: category.id } });
  };

  const openService = (service: PopularService) =>
    router.push({ pathname: '/service/[id]', params: { id: service.id } });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.locationRow}>
              <UiIcon name="location" size={16} color={colors.primary} />
              <Text variant="caption" color="textMuted">
                Deliver to
              </Text>
            </View>
            <Text variant="subtitle" color="text">
              Home · Hyderabad
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            onPress={() => openPlaceholder('Notifications', 'notifications')}
            style={({ pressed }) => [styles.bell, pressed && styles.pressed]}
          >
            <UiIcon name="bell" size={22} color={colors.text} />
            <View style={styles.badgeDot} />
          </Pressable>
        </View>

        <Spacer size="lg" />
        <Text variant="h2">What do you need help with today?</Text>
        <Spacer size="lg" />

        <SearchBar onPress={() => openPlaceholder('Search', 'search')} />

        <Spacer size="xl" />
        <PromoBanner />

        {/* Categories */}
        <Spacer size="xl" />
        <SectionHeader title="Categories" />
        <Spacer size="lg" />
        <CategoryGrid categories={SERVICE_CATEGORIES} onSelect={openCategory} />

        {/* Popular services */}
        <Spacer size="xl" />
        <SectionHeader
          title="Popular services"
          actionLabel="See all"
          onAction={() => openPlaceholder('Popular Services', 'popular')}
        />
        <Spacer size="lg" />
        <View style={styles.serviceList}>
          {POPULAR_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} onPress={openService} />
          ))}
        </View>

        <Spacer size="xxl" />
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({
  title,
  actionLabel,
  onAction,
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text variant="h3">{title}</Text>
      {actionLabel ? (
        <Pressable hitSlop={8} accessibilityRole="button" onPress={onAction}>
          <Text variant="button" color="primary">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    gap: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bell: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
  },
  pressed: {
    opacity: 0.7,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceList: {
    gap: spacing.md,
  },
});
