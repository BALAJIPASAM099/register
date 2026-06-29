import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Text, Button, CountryCodePicker } from '@/components/common';
import { Spacer } from '@/components/layout';
import { DEFAULT_COUNTRY, LAYOUT, type Country } from '@/constants';
import { isValidNationalNumber, digitsOnly } from '@/utils';
import { colors, radius, spacing, fontSizes } from '@/theme';

export default function LoginScreen() {
  const router = useRouter();

  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);

  const onChangePhone = (text: string) => {
    setPhone(digitsOnly(text).slice(0, country.nsnLength));
    if (error) setError(null);
  };

  const onChangeCountry = (next: Country) => {
    setCountry(next);
    setPhone((p) => digitsOnly(p).slice(0, next.nsnLength));
    if (error) setError(null);
  };

  const onContinue = () => {
    if (!isValidNationalNumber(phone, country.nsnLength)) {
      setError(`Please enter a valid ${country.nsnLength}-digit mobile number.`);
      return;
    }
    // TODO: request an OTP for `${country.dial}${phone}` from the backend.
    router.push({
      pathname: '/verify-otp',
      params: { dial: country.dial, phone },
    });
  };

  const borderColor = error
    ? colors.error
    : focused
      ? colors.primary
      : colors.border;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <View style={styles.logoWrap}>
              <Image
                source={require('../assets/icon.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text variant="h1">Enter your mobile number</Text>
            <Spacer size="sm" />
            <Text variant="body" color="textSecondary">
              We’ll send you a verification code to confirm it’s really you.
            </Text>

            <Spacer size="xxl" />

            <Text variant="bodySmall" color="textSecondary" style={styles.label}>
              Mobile number
            </Text>
            <Spacer size="xs" />

            <View style={[styles.field, { borderColor }]}>
              <CountryCodePicker value={country} onChange={onChangeCountry} />
              <View style={styles.fieldDivider} />
              <TextInput
                value={phone}
                onChangeText={onChangePhone}
                placeholder="Mobile number"
                placeholderTextColor={colors.textMuted}
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
                maxLength={country.nsnLength}
                style={styles.input}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onSubmitEditing={onContinue}
                returnKeyType="done"
                accessibilityLabel="Mobile number"
              />
            </View>

            {error ? (
              <>
                <Spacer size="xs" />
                <Text variant="caption" color="error">
                  {error}
                </Text>
              </>
            ) : null}

            <Spacer size="xxl" />

            <Button
              label="Continue"
              onPress={onContinue}
              fullWidth
              disabled={phone.length === 0}
            />

            <Spacer size="lg" />

            <Text variant="caption" color="textMuted" align="center">
              By continuing, you agree to our Terms of Service and Privacy
              Policy.
            </Text>

            <Spacer size="xl" />

            <View style={styles.registerRow}>
              <Text variant="bodySmall" color="textSecondary">
                New to HomeHelp?{' '}
              </Text>
              <Pressable onPress={() => router.push('/register')} hitSlop={8}>
                <Text variant="button" color="primary">
                  Create account
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const FIELD_HEIGHT = 58;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  content: {
    width: '100%',
    maxWidth: LAYOUT.maxContentWidth,
    alignSelf: 'center',
  },
  logoWrap: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  logo: {
    width: 40,
    height: 40,
  },
  label: {
    marginLeft: spacing.xs,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: FIELD_HEIGHT,
    borderWidth: 1.5,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  fieldDivider: {
    width: StyleSheet.hairlineWidth,
    height: '56%',
    backgroundColor: colors.border,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: spacing.md,
    fontSize: fontSizes.lg,
    color: colors.text,
    letterSpacing: 0.5,
  },
  registerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
