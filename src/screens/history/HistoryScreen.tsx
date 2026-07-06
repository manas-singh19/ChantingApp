/** 4e · History — calendar heatmap + selected-day sessions (live) */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Card, ListGroup, ListRow } from '../../components';
import { BackButton } from '../../components/Header';
import { ChevronLeftThin, ChevronRightThin, BarChart } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useFocusAsync } from '../../hooks/useAsync';
import { getMonthHeat, getDaySessions } from '../../services/sessions';

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function HistoryScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const heatRamp = [t.colors.heat1, t.colors.heat2, t.colors.heat3, t.colors.heat4];

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mon = 0

  const { data: heat } = useFocusAsync(() => getMonthHeat(year, month));
  const { data: day } = useFocusAsync(() => getDaySessions());

  // cells: leading blanks + days
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const rows: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  const cellFor = (d: number) => {
    const level = heat?.byDay[d] ?? 0;
    const selected = heat?.today === d;
    if (level === 0) {
      return { bg: 'transparent', dashed: true, text: t.colors.textTertiary, weight: fontFamily.regular, ring: selected };
    }
    return {
      bg: heatRamp[level - 1],
      dashed: false,
      text: level >= 4 ? '#FFFFFF' : level >= 3 ? '#3E2A18' : t.colors.onSurfaceAlt,
      weight: level >= 3 ? fontFamily.semibold : fontFamily.regular,
      ring: selected,
    };
  };

  return (
    <Screen scroll wide topPad={36}>
      <View style={styles.topRow}>
        <BackButton onPress={() => nav.goBack()} />
        <Pressable onPress={() => nav.navigate('WeeklyInsights')} hitSlop={10}>
          <BarChart size={20} color={t.colors.textSecondary} />
        </Pressable>
      </View>

      <View style={styles.titleRow}>
        <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>History</Txt>
        <View style={styles.monthNav}>
          <ChevronLeftThin size={16} color={t.colors.textSecondary} />
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.basel, color: t.colors.textPrimary }}>
            {monthLabel}
          </Txt>
          <ChevronRightThin size={16} color={t.colors.toggleOff} />
        </View>
      </View>

      <Card radius={t.radii.cardLg} style={styles.calendar}>
        <View style={styles.weekHead}>
          {WEEKDAYS.map((d, i) => (
            <Txt key={i} style={[styles.weekday, { color: t.colors.textTertiary }]}>{d}</Txt>
          ))}
        </View>
        {rows.map((row, ri) => (
          <View key={ri} style={styles.week}>
            {row.map((d, ci) => {
              if (d == null) return <View key={ci} style={styles.cell} />;
              const c = cellFor(d);
              return (
                <View key={ci} style={styles.cell}>
                  <View
                    style={[
                      styles.day,
                      {
                        backgroundColor: c.bg,
                        borderWidth: c.dashed ? 1 : c.ring ? 2 : 0,
                        borderColor: c.dashed ? t.colors.border : t.colors.textPrimary,
                        borderStyle: c.dashed ? 'dashed' : 'solid',
                      },
                    ]}>
                    <Txt style={{ fontFamily: c.weight, fontSize: 13, color: c.text }}>{d}</Txt>
                  </View>
                </View>
              );
            })}
          </View>
        ))}
        <View style={styles.legend}>
          <Txt style={{ fontSize: 11, color: t.colors.textSecondary }}>Less</Txt>
          {heatRamp.map((c, i) => (
            <View key={i} style={[styles.swatch, { backgroundColor: c }]} />
          ))}
          <Txt style={{ fontSize: 11, color: t.colors.textSecondary }}>More</Txt>
        </View>
      </Card>

      <Txt style={[t.text.sectionLabel, { marginTop: 20 }]}>
        {day ? `${day.label} · ${day.total} chants` : ' '}
      </Txt>
      {day && day.rows.length > 0 ? (
        <ListGroup style={{ marginTop: 10 }}>
          {day.rows.map((s, i) => (
            <ListRow
              key={i}
              divider={i < day.rows.length - 1}
              paddingVertical={12}
              paddingHorizontal={16}
              onPress={() => nav.navigate('EditSession', { id: s.id, mantra: s.mantra, count: s.count })}>
              <View style={{ flex: 1, gap: 1 }}>
                <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.basel, color: t.colors.textPrimary }}>
                  {s.mantra}
                </Txt>
                <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>{s.meta}</Txt>
              </View>
              <Txt serif style={{ fontSize: t.fontSize.d2xl, color: t.colors.textPrimary }}>{s.count}</Txt>
            </ListRow>
          ))}
        </ListGroup>
      ) : (
        <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary, marginTop: 10 }}>
          No sessions logged today.
        </Txt>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  monthNav: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  calendar: { marginTop: 22, paddingVertical: 18, paddingHorizontal: 16 },
  weekHead: { flexDirection: 'row', marginBottom: 10 },
  weekday: { flex: 1, textAlign: 'center', fontFamily: fontFamily.semibold, fontSize: 11, letterSpacing: 0.4 },
  week: { flexDirection: 'row', marginBottom: 6 },
  cell: { flex: 1, paddingHorizontal: 3 },
  day: { aspectRatio: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14, justifyContent: 'flex-end' },
  swatch: { width: 12, height: 12, borderRadius: 4 },
});
