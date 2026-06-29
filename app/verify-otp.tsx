import { useCallback, useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, Button, OtpInput } from '@/components/common';
import { Spacer } from '@/components/layout';
import { LAYOUT } from '@/constants';
import { colors, spacing } from '@/theme';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const formatTimer = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function VerifyOtpScreen() {
  const router = useRouter();
  const { dial, phone } = useLocalSearchParams<{
    dial?: string;
    phone?: string;
  }>();

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  // Resend countdown.
  useEffect(() => {
    if (seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [seconds]);

  const fullNumber = dial && phone ? `${dial} ${phone}` : 'your number';

  const verify = useCallback(
    (value: string) => {
      if (value.length !== OTP_LENGTH) {
        setError(`Please enter the ${OTP_LENGTH}-digit code.`);
        return;
      }
      // TODO: verify `value` against the backend for `${dial}${phone}`.
      // On success, persist the session and route into the app.
      router.replace('/home');
    },
    [router],
  );

  const onChange = (value: string) => {
    setCode(value);
    if (error) setError(null);
    if (value.length === OTP_LENGTH) verify(value); // auto-submit when complete
  };

  const onResend = () => {
    if (seconds > 0) return;
    setCode('');
    setError(null);
    setSeconds(RESEND_SECONDS);
    // TODO: trigger a fresh OTP request.
  };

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
            <Text variant="h1">Verify your number</Text>
            <Spacer size="sm" />
            <Text variant="body" color="textSecondary">
              Enter the {OTP_LENGTH}-digit code we sent to{' '}
              <Text variant="body" color="text">
                {fullNumber}
              </Text>
              .
            </Text>
            <Pressable onPress={() => router.back()} hitSlop={8}>
              <Text variant="bodySmall" color="primary" style={styles.change}>
                Change number
              </Text>
            </Pressable>

            <Spacer size="xxl" />

            <OtpInput
              value={code}
              onChange={onChange}
              length={OTP_LENGTH}
              error={!!error}
            />

            {error ? (
              <>
                <Spacer size="sm" />
                <Text variant="caption" color="error">
                  {error}
                </Text>
              </>
            ) : null}

            <Spacer size="xxl" />

            <Button
              label="Verify"
              onPress={() => verify(code)}
              fullWidth
              disabled={code.length !== OTP_LENGTH}
            />

            <Spacer size="xl" />

            <View style={styles.resendRow}>
              <Text variant="bodySmall" color="textSecondary">
                Didn’t get the code?{' '}
              </Text>
              {seconds > 0 ? (
                <Text variant="bodySmall" color="textMuted">
                  Resend in {formatTimer(seconds)}
                </Text>
              ) : (
                <Pressable onPress={onResend} hitSlop={8}>
                  <Text variant="button" color="primary">
                    Resend code
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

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
  change: {
    marginTop: spacing.sm,
  },
  resendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
