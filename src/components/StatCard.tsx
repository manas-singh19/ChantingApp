/**
 * StatCard — a small stat tile: a serif number over an uppercase caption.
 * Used in the dashboard score row and the profile lifetime stats.
 * `suffix` renders an inline accent unit (e.g. " days").
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';

export const StatCard: React.FC<{
  value: string;
  label: string;
  suffix?: string;
  size?: number;
}> = ({ value, label, suffix, size }) => {
  const t = useTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: t.colors.surface,
          borderColor: t.colors.border,
          borderRadius: t.radii.button,
        },
      ]}>
      <Txt
        serif
        style={{ fontSize: size ?? t.fontSize.d6xl, color: t.colors.textPrimary }}>
        {value}
        {suffix ? (
          <Txt serif style={{ fontSize: t.fontSize.xl, color: t.colors.accent }}>
            {suffix}
          </Txt>
        ) : null}
      </Txt>
      <Txt
        style={{
          fontFamily: fontFamily.semibold,
          fontSize: t.fontSize.xs,
          letterSpacing: t.tracking.tight,
          textTransform: 'uppercase',
          color: t.colors.textSecondary,
        }}>
        {label}
      </Txt>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 12,
    gap: 2,
  },
});
