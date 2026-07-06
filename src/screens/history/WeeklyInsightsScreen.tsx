/** 5a · Weekly insights */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Card } from '../../components';
import { BackButton } from '../../components/Header';
import { Clock, BarChart, Mic, Flame, Info } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useFocusAsync } from '../../hooks/useAsync';
import { getWeekInsights } from '../../services/sessions';
import { WEEK_BARS } from '../../data/mock';

function InsightCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  const t = useTheme();
  return (
    <Card radius={t.radii.button} style={styles.insight}>
      {icon}
      <Txt serif style={{ fontSize: t.fontSize.d3xl, color: t.colors.textPrimary, marginTop: 5 }}>
        {value}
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
    </Card>
  );
}

export default function WeeklyInsightsScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const heat = [t.colors.heat1, t.colors.heat2, t.colors.heat3, t.colors.heat4];
  const { data: week } = useFocusAsync(getWeekInsights);
  const bars = week?.bars ?? WEEK_BARS;
  const total = week?.total ?? '1,286';
  const daysPracticed = week?.daysPracticed ?? 6;
  const avgMinutes = week?.avgMinutes ?? 26;

  return (
    <Screen scroll wide topPad={36}>
      <BackButton onPress={() => nav.goBack()} style={{ marginBottom: 24 }} />
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>This week</Txt>
      <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary, marginTop: 2 }}>June 29 – July 5</Txt>

      <Card radius={t.radii.cardLg} style={styles.chartCard}>
        <View style={styles.chartHead}>
          <Txt serif style={{ fontSize: t.fontSize.d6xl, color: t.colors.textPrimary }}>
            {total}{' '}
            <Txt style={{ fontFamily: fontFamily.regular, fontSize: t.fontSize.base, color: t.colors.textSecondary }}>
              chants
            </Txt>
          </Txt>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.smd, color: t.colors.success }}>
            ↑ 18% vs last week
          </Txt>
        </View>
        <View style={styles.bars}>
          {bars.map((b, i) => {
            const best = b.level === 4;
            return (
              <View key={i} style={styles.barCol}>
                <View style={styles.barTrack}>
                  <View style={{ width: '100%', height: b.h, borderRadius: 6, backgroundColor: heat[b.level - 1] }} />
                </View>
                <Txt
                  style={{
                    fontFamily: best ? fontFamily.bold : fontFamily.regular,
                    fontSize: 11,
                    color: best ? t.colors.textPrimary : t.colors.textSecondary,
                  }}>
                  {b.day}
                </Txt>
              </View>
            );
          })}
        </View>
      </Card>

      <View style={styles.grid}>
        <InsightCard icon={<Clock size={16} color={t.colors.accent} />} value="6 – 7 AM" label="Best time of day" />
        <InsightCard icon={<BarChart size={16} color={t.colors.accent} />} value={`${avgMinutes} min`} label="Avg session" />
        <InsightCard icon={<Mic size={16} color={t.colors.accent} />} value="Mornings" label="Quietest sessions" />
        <InsightCard icon={<Flame size={16} color={t.colors.accent} />} value={`${daysPracticed} of 7`} label="Days practiced" />
      </View>

      <View style={styles.narrative}>
        <Info size={14} color={t.colors.accent} />
        <Txt style={{ flex: 1, fontSize: t.fontSize.smd, color: t.colors.textSecondary, lineHeight: 19 }}>
          You chant most, and in the quietest surroundings, just after 6 AM. Friday was your strongest day.
        </Txt>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chartCard: { marginTop: 20, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 14 },
  chartHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  bars: { flexDirection: 'row', gap: 10, alignItems: 'flex-end', height: 96, marginTop: 16 },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  barTrack: { width: '100%', justifyContent: 'flex-end', height: 80 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  insight: { width: '48%', padding: 14, gap: 3 },
  narrative: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', marginTop: 14 },
});
