import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, fontSizes } from '@/theme';
import { COUNTRIES, type Country } from '@/constants';
import { Text } from './Text';

interface CountryCodePickerProps {
  value: Country;
  onChange: (country: Country) => void;
}

/**
 * Country dial-code picker: a compact trigger that opens a searchable
 * bottom-sheet list. Pure react-native (no extra dependencies).
 */
export const CountryCodePicker: React.FC<CountryCodePickerProps> = ({
  value,
  onChange,
}) => {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digits = q.replace(/[^\d]/g, '');
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        (digits.length > 0 && c.dial.replace('+', '').includes(digits)),
    );
  }, [query]);

  const close = () => {
    setOpen(false);
    setQuery('');
  };

  const select = (country: Country) => {
    onChange(country);
    close();
  };

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Country code, ${value.name}, ${value.dial}`}
        style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}
      >
        <Text style={styles.flag}>{value.flag}</Text>
        <Text variant="subtitle" color="text">
          {value.dial}
        </Text>
        <View style={styles.caret} />
      </Pressable>

      <Modal
        visible={open}
        animationType="slide"
        transparent
        onRequestClose={close}
        statusBarTranslucent
      >
        <Pressable style={styles.backdrop} onPress={close} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}>
          <View style={styles.grabber} />

          <View style={styles.sheetHeader}>
            <Text variant="h3">Select country</Text>
            <Pressable onPress={close} hitSlop={12} accessibilityRole="button">
              <Text variant="button" color="primary">
                Done
              </Text>
            </Pressable>
          </View>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search country or code"
            placeholderTextColor={colors.textMuted}
            style={styles.search}
            autoCorrect={false}
            autoCapitalize="none"
          />

          <FlatList
            data={results}
            keyExtractor={(item) => item.code}
            keyboardShouldPersistTaps="handled"
            initialNumToRender={14}
            style={styles.list}
            ListEmptyComponent={
              <Text
                variant="body"
                color="textMuted"
                align="center"
                style={styles.empty}
              >
                No countries found
              </Text>
            }
            renderItem={({ item }) => {
              const selected = item.code === value.code;
              return (
                <Pressable
                  onPress={() => select(item)}
                  style={({ pressed }) => [
                    styles.row,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.flag}>{item.flag}</Text>
                  <View style={styles.rowText}>
                    <Text variant="body" color="text">
                      {item.name}
                    </Text>
                    <Text variant="caption" color="textMuted">
                      {item.code}
                    </Text>
                  </View>
                  <Text variant="subtitle" color="textSecondary">
                    {item.dial}
                  </Text>
                  {selected ? (
                    <Text variant="button" color="primary" style={styles.check}>
                      ✓
                    </Text>
                  ) : null}
                </Pressable>
              );
            }}
          />
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    height: '100%',
  },
  flag: {
    fontSize: fontSizes.xl,
  },
  caret: {
    width: 8,
    height: 8,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.textMuted,
    transform: [{ rotate: '45deg' }],
    marginLeft: 2,
    marginTop: -3,
  },
  pressed: {
    opacity: 0.6,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    maxHeight: '82%',
  },
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.gray300,
    marginBottom: spacing.md,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  search: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSizes.md,
    color: colors.text,
    backgroundColor: colors.gray50,
    marginBottom: spacing.sm,
  },
  list: {
    flexGrow: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  rowText: {
    flex: 1,
  },
  check: {
    marginLeft: spacing.sm,
  },
  empty: {
    paddingVertical: spacing.xxl,
  },
});
