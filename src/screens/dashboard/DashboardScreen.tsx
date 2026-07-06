/** 1d · Dashboard  (+ 5d offline & sync state as a toggle) — live Supabase data */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Screen,
  Txt,
  StatCard,
  ChantCircle,
  ListGroup,
  ListRow,
} from '../../components';
import { ChevronRight, WifiOff, Sync, Headphones } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useFocusAsync } from '../../hooks/useAsync';
import { getStats } from '../../services/sessions';
import { getRecentSessions } from '../../services/sessions';
import { getProfile } from '../../services/profile';

function ContinuePill() {
  const t = useTheme();
  return (
    <View style={[styles.pill, { backgroundColor: t.colors.feature }]}>
      <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.md, color: t.colors.featureText }}>
        Continue chanting
      </Txt>
      <ChevronRight size={12} color={t.colors.featureText} strokeWidth={2.4} />
    </View>
  );
}

const today = () =>
  new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export default function DashboardScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const [offline, setOffline] = React.useState(false);

  const { data: stats } = useFocusAsync(getStats);
  const { data: recent } = useFocusAsync(() => getRecentSessions(2));
  const { data: profile } = useFocusAsync(getProfile);

  const firstName = profile?.firstName ?? 'there';
  const mantra = profile?.preferredMantra ?? 'Om Namah Shivaya';
  const target = profile?.dailyTarget ?? 108;
  const todayCount = stats?.todayCount ?? 0;

  return (
    <Screen scroll bottomNav>
      {offline ? (
        <View style={[styles.offlineBanner, { backgroundColor: t.colors.feature }]}>
          <WifiOff size={14} color={t.colors.featureAccent} strokeWidth={1.8} />
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.smd, color: t.colors.featureText }}>
            You're offline — chanting still counts
          </Txt>
        </View>
      ) : null}

      <View style={styles.headerRow}>
        <Txt serif style={{ fontSize: t.fontSize.d8xl, color: t.colors.textPrimary }}>
          Good morning, {firstName}
        </Txt>
        <Pressable onPress={() => setOffline(o => !o)} hitSlop={10}>
          <WifiOff size={20} color={offline ? t.colors.accent : t.colors.textTertiary} strokeWidth={1.8} />
        </Pressable>
      </View>
      <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary, marginTop: 2 }}>{today()}</Txt>

      <View style={styles.stats}>
        <Pressable style={styles.statFlex} onPress={() => nav.navigate('History')}>
          <StatCard value={String(todayCount)} label="Today" />
        </Pressable>
        <Pressable style={styles.statFlex} onPress={() => nav.navigate('GraceDay')}>
          <StatCard value={String(stats?.streak ?? 0)} suffix=" days" label="Streak" />
        </Pressable>
        <Pressable style={styles.statFlex} onPress={() => nav.navigate('Milestone')}>
          <StatCard value={stats?.allTime ?? '0'} label="All time" />
        </Pressable>
      </View>

      {offline ? (
        <View style={[styles.syncCard, { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.button }]}>
          <Sync size={18} color={t.colors.accent} strokeWidth={1.8} />
          <View style={{ flex: 1 }}>
            <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.base, color: t.colors.textPrimary }}>
              Sessions saved on this phone
            </Txt>
            <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>
              Syncs to your account when you're back online
            </Txt>
          </View>
        </View>
      ) : null}

      <View style={styles.sessionMeta}>
        <View style={styles.sessionMetaRow}>
          <Txt style={t.text.overline}>
            Today · {todayCount} of {target}
          </Txt>
          <Pressable onPress={() => nav.navigate('MantraAudioGuide')} hitSlop={8}>
            <Headphones size={16} color={t.colors.textSecondary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.circleWrap}>
        <ChantCircle
          size={272}
          variant="light"
          mantra={mantra}
          onPress={() => nav.navigate('Session')}
          footer={<ContinuePill />}
          ripple={false}
        />
      </View>

      {offline ? (
        <Txt style={[styles.offlineNote, { color: t.colors.textSecondary }]}>
          Counting, streaks and grace days work fully offline.{'\n'}Only backup and multi-device sync need internet.
        </Txt>
      ) : (
        <>
          <Txt style={[t.text.sectionLabel, { marginTop: 28 }]}>Previous chanting</Txt>
          {recent && recent.length > 0 ? (
            <ListGroup style={{ marginTop: 8 }}>
              {recent.map((s, i) => (
                <ListRow key={i} divider={i < recent.length - 1} paddingVertical={12} paddingHorizontal={16} onPress={() => nav.navigate('EditSession', { id: s.id, mantra: s.mantra, count: s.count })}>
                  <View style={{ flex: 1, gap: 1 }}>
                    <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.basel, color: t.colors.textPrimary }}>
                      {s.mantra}
                    </Txt>
                    <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>{s.meta}</Txt>
                  </View>
                  <Txt serif style={{ fontSize: t.fontSize.d2xl, color: t.colors.textPrimary }}>
                    {s.count}
                  </Txt>
                </ListRow>
              ))}
            </ListGroup>
          ) : (
            <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary, marginTop: 10 }}>
              No sessions yet — tap the circle to begin your first mala.
            </Txt>
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'center',
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stats: { flexDirection: 'row', gap: 10, marginTop: 20 },
  statFlex: { flex: 1 },
  syncCard: {
    marginTop: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  sessionMeta: { alignItems: 'center', gap: 4, marginTop: 34 },
  sessionMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  circleWrap: { alignItems: 'center', marginTop: 18 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 99,
  },
  offlineNote: { marginTop: 18, fontSize: 12.5, textAlign: 'center', lineHeight: 19 },
});
