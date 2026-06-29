import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from '@/components/common';
import { Spacer, ScreenHeader } from '@/components/layout';
import { ServiceCard } from '@/components/home';
import {
  SERVICE_CATEGORIES,
  getServicesByCategory,
  type PopularService,
} from '@/constants';
import { colors, spacing } from '@/theme';

export default function CategoryScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const category = SERVICE_CATEGORIES.find((c) => c.id === slug);
  const services = slug ? getServicesByCategory(slug) : [];
  const title = category?.name ?? 'Services';

  const openService = (service: PopularService) =>
    router.push({ pathname: '/service/[id]', params: { id: service.id } });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title={title} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="body" color="textSecondary">
          {services.length > 0
            ? `${services.length} services available`
            : 'No services here yet.'}
        </Text>
        <Spacer size="lg" />

        <View style={styles.list}>
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onPress={openService}
            />
          ))}
        </View>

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
  list: {
    gap: spacing.md,
  },
});
