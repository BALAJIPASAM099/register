import React, { useRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, radius, spacing, fontSizes, fontWeights } from '@/theme';
import { Text } from './Text';

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Number of digits. Defaults to 6. */
  length?: number;
  autoFocus?: boolean;
  /** Render every cell in the error state. */
  error?: boolean;
}

/**
 * Segmented OTP entry. A single transparent TextInput overlays the cells, so
 * native paste, backspace, and SMS autofill all work without juggling a ref
 * per box.
 */
export const OtpInput: React.FC<OtpInputProps> = ({
  value,
  onChange,
  length = 6,
  autoFocus = true,
  error = false,
}) => {
  const inputRef = useRef<TextInput>(null);
  const focus = () => inputRef.current?.focus();

  const handleChange = (text: string) => {
    onChange(text.replace(/\D/g, '').slice(0, length));
  };

  return (
    <Pressable onPress={focus} style={styles.row} accessibilityLabel="One-time code">
      {Array.from({ length }).map((_, i) => {
        const char = value[i] ?? '';
        const filled = i < value.length;
        const active = i === value.length || (i === length - 1 && value.length === length);

        return (
          <View
            key={i}
            style={[
              styles.cell,
              filled && styles.cellFilled,
              active && styles.cellActive,
              error && styles.cellError,
            ]}
          >
            <Text style={styles.digit}>{char}</Text>
          </View>
        );
      })}

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        maxLength={length}
        autoFocus={autoFocus}
        caretHidden
        contextMenuHidden
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        style={styles.hiddenInput}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    position: 'relative',
  },
  cell: {
    flex: 1,
    height: 58,
    maxWidth: 56,
    borderWidth: 1.5,
    borderRadius: radius.lg,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellFilled: {
    borderColor: colors.primaryLight,
  },
  cellActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySurface,
  },
  cellError: {
    borderColor: colors.error,
  },
  digit: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.semibold,
    color: colors.text,
  },
  // Transparent overlay that actually captures input across all cells.
  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
  },
});
