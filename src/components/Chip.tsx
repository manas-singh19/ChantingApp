/**
 * Chips & segmented controls.
 *  - <Chip>              pill or square selectable option.
 *  - <SegmentedControl>  equal-width segmented selector (goal type, targets).
 */
import React from 'react';
import { Pressable, View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  pill?: boolean; // fully rounded pill vs. 12px square
  flex?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected,
  onPress,
  pill,
  flex,
  style,
}) => {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          flex: flex ? 1 : undefined,
          borderRadius: pill ? t.radii.pill : t.radii.sm,
          paddingVertical: pill ? 7 : 12,
          paddingHorizontal: pill ? 14 : 0,
          backgroundColor: selected ? t.colors.primaryBg : t.colors.surface,
          borderWidth: selected ? 0 : 1,
          borderColor: t.colors.border,
        },
        style,
      ]}>
      <Txt
        style={{
          fontFamily: selected ? fontFamily.semibold : fontFamily.regular,
          fontSize: t.fontSize.md,
          color: selected ? t.colors.primaryText : t.colors.textMuted,
        }}>
        {label}
      </Txt>
    </Pressable>
  );
};

interface SegmentedProps {
  options: string[];
  value: string;
  onChange?: (v: string) => void;
  style?: StyleProp<ViewStyle>;
}

export const SegmentedControl: React.FC<SegmentedProps> = ({
  options,
  value,
  onChange,
  style,
}) => {
  const t = useTheme();
  return (
    <View style={[styles.segRow, style]}>
      {options.map(opt => {
        const selected = opt === value;
        return (
          <Pressable
            key={opt}
            onPress={() => onChange?.(opt)}
            style={[
              styles.segment,
              {
                borderRadius: t.radii.sm,
                backgroundColor: selected ? t.colors.primaryBg : t.colors.surface,
                borderWidth: selected ? 0 : 1,
                borderColor: t.colors.border,
              },
            ]}>
            <Txt
              style={{
                fontFamily: selected ? fontFamily.semibold : fontFamily.regular,
                fontSize: t.fontSize.md,
                color: selected ? t.colors.primaryText : t.colors.textMuted,
              }}>
              {opt}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  chip: { alignItems: 'center', justifyContent: 'center' },
  segRow: { flexDirection: 'row', gap: 8 },
  segment: { flex: 1, alignItems: 'center', paddingVertical: 11 },
});
