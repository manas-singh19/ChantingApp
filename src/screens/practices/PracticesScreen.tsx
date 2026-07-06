/** 1e · Practices tab */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Card, ProgressBar } from '../../components';
import { ChevronRight, Plus } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useFocusAsync } from '../../hooks/useAsync';
import { getActivePractice, listPresets } from '../../services/practices';

export default function PracticesScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { data: active } = useFocusAsync(getActivePractice);
  const presets = listPresets();

  return (
    <Screen scroll bottomNav>
      <Txt serif style={{ fontSize: t.fontSize.d8xl, color: t.colors.textPrimary }}>Practices</Txt>
      <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary, marginTop: 2 }}>
        Pick a goal, or make your own
      </Txt>

      {/* active practice */}
      {active ? (
        <Card feature radius={t.radii.cardLg} style={styles.active}>
          <View style={styles.activeHead}>
            <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.xs, letterSpacing: t.tracking.overline, textTransform: 'uppercase', color: t.colors.featureAccent }}>
              Active now
            </Txt>
            <Txt style={{ fontSize: t.fontSize.sm, color: t.colors.featureTextDim }}>{active.dayLabel}</Txt>
          </View>
          <Txt serif style={{ fontSize: t.fontSize.d5xl, color: t.colors.featureText }}>{active.name}</Txt>
          <View style={{ gap: 7 }}>
            <ProgressBar progress={active.progress} height={6} onDark />
            <View style={styles.activeMeta}>
              <Txt style={{ fontSize: t.fontSize.sm, color: t.colors.featureTextDim }}>{active.progressLabel}</Txt>
              <Txt style={{ fontSize: t.fontSize.sm, color: t.colors.featureTextDim }}>{active.percentLabel}</Txt>
            </View>
          </View>
        </Card>
      ) : null}

      {/* preset list */}
      <View style={styles.list}>
        {presets.map(p => (
          <Card key={p.name} style={styles.row}>
            <Pressable style={styles.rowInner} onPress={() => nav.navigate('PracticeCreated')}>
              <View style={[styles.badge, { backgroundColor: t.colors.accentTint }]}>
                <Txt serif style={{ fontSize: t.fontSize.xxl, color: t.colors.accent }}>{p.badge}</Txt>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.xl, color: t.colors.textPrimary }}>{p.name}</Txt>
                <Txt style={{ fontSize: t.fontSize.md, color: t.colors.textSecondary }}>{p.detail}</Txt>
              </View>
              <ChevronRight size={16} color={t.colors.textTertiary} />
            </Pressable>
          </Card>
        ))}

        {/* create your own (dashed) */}
        <Pressable onPress={() => nav.navigate('CreatePractice')}>
          <Card dashed style={styles.row}>
            <View style={styles.rowInner}>
              <View style={[styles.badge, { backgroundColor: t.colors.bg, borderWidth: 1, borderColor: t.colors.border }]}>
                <Plus size={18} color={t.colors.accent} strokeWidth={2} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.xl, color: t.colors.textPrimary }}>Create your own</Txt>
                <Txt style={{ fontSize: t.fontSize.md, color: t.colors.textSecondary }}>Set a mantra, target and duration</Txt>
              </View>
            </View>
          </Card>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  active: { marginTop: 20, padding: 20, gap: 14 },
  activeHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activeMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  list: { gap: 10, marginTop: 18 },
  row: { padding: 0 },
  rowInner: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16, paddingHorizontal: 18 },
  badge: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
