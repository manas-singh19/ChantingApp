/**
 * StatRow — a white card holding 2–3 serif stats separated by hairline
 * dividers (session-complete summary, practice-created summary).
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';

export interface Stat {
  value: string;
  unit?: string;
  label: string;
  accent?: boolean;
}

export const StatRow: React.FC<{ stats: Stat[] }> = ({ stats }) => {
  const t = useTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.card },
      ]}>
      {stats.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <View style={[styles.divider, { backgroundColor: t.colors.divider }]} /> : null}
          <View style={styles.stat}>
            <Txt serif style={{ fontSize: t.fontSize.d4xl, color: s.accent ? t.colors.accent : t.colors.textPrimary }}>
              {s.value}
              {s.unit ? (
                <Txt serif style={{ fontSize: t.fontSize.base, color: t.colors.textSecondary }}>
                  {' '}
                  {s.unit}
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
              {s.label}
            </Txt>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 22,
    gap: 24,
    alignSelf: 'center',
  },
  stat: { gap: 2 },
  divider: { width: 1, alignSelf: 'stretch' },
});
