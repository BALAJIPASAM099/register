import { useState } from 'react';
import {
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
import { Text, Button, Input, CountryCodePicker } from '@/components/common';
import { Spacer } from '@/components/layout';
import { DEFAULT_COUNTRY, LAYOUT, type Country } from '@/constants';
import { isEmail, isValidNationalNumber, hasMinLength, digitsOnly } from '@/utils';
import { colors, radius, spacing, fontSizes } from '@/theme';

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
}

export default function RegisterScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [phoneFocused, setPhoneFocused] = useState(false);

  const clearError = (key: keyof Errors) => {
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onContinue = () => {
    const next: Errors = {};
    if (!hasMinLength(name, 2)) next.name = 'Please enter your full name.';
    if (!isEmail(email)) next.email = 'Please enter a valid email address.';
    if (!isValidNationalNumber(phone, country.nsnLength)) {
      next.phone = `Enter a valid ${country.nsnLength}-digit mobile number.`;
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // TODO: create the account / request an OTP for `${country.dial}${phone}`.
    router.push({
      pathname: '/verify-otp',
      params: { dial: country.dial, phone, name, email },
    });
  };

  const phoneBorder = errors.phone
    ? colors.error
    : phoneFocused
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
            <Text variant="h1">Create your account</Text>
            <Spacer size="sm" />
            <Text variant="body" color="textSecondary">
              Join HomeHelp to book trusted professionals for your home.
            </Text>

            <Spacer size="xxl" />

            <Input
              label="Full name"
              value={name}
              onChangeText={(t) => {
                setName(t);
                clearError('name');
              }}
              placeholder="e.g. Priya Sharma"
              autoCapitalize="words"
              textContentType="name"
              error={errors.name}
            />

            <Spacer size="lg" />

            <Input
              label="Email"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                clearError('email');
              }}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
              error={errors.email}
            />

            <Spacer size="lg" />

            <Text variant="bodySmall" color="textSecondary" style={styles.label}>
              Mobile number
            </Text>
            <Spacer size="xs" />
            <View style={[styles.phoneField, { borderColor: phoneBorder }]}>
              <CountryCodePicker
                value={country}
                onChange={(c) => {
                  setCountry(c);
                  setPhone((p) => digitsOnly(p).slice(0, c.nsnLength));
                  clearError('phone');
                }}
              />
              <View style={styles.fieldDivider} />
              <TextInput
                value={phone}
                onChangeText={(t) => {
                  setPhone(digitsOnly(t).slice(0, country.nsnLength));
                  clearError('phone');
                }}
                placeholder="Mobile number"
                placeholderTextColor={colors.textMuted}
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
                maxLength={country.nsnLength}
                style={styles.phoneInput}
                onFocus={() => setPhoneFocused(true)}
                onBlur={() => setPhoneFocused(false)}
              />
            </View>
            {errors.phone ? (
              <>
                <Spacer size="xs" />
                <Text variant="caption" color="error">
                  {errors.phone}
                </Text>
              </>
            ) : null}

            <Spacer size="xxl" />

            <Button label="Continue" onPress={onContinue} fullWidth />

            <Spacer size="lg" />

            <View style={styles.footer}>
              <Text variant="bodySmall" color="textSecondary">
                Already have an account?{' '}
              </Text>
              <Pressable onPress={() => router.replace('/login')} hitSlop={8}>
                <Text variant="button" color="primary">
                  Log in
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
  label: {
    marginLeft: spacing.xs,
  },
  phoneField: {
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
  phoneInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: spacing.md,
    fontSize: fontSizes.lg,
    color: colors.text,
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
