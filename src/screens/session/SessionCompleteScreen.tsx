/** 4c · Session complete */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Button, StatRow } from '../../components';
import { Flame } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

export default function SessionCompleteScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();

  return (
    <Screen wide topPad={36} contentStyle={styles.content}>
      <View style={styles.top}>
        <Txt style={[t.text.overline, { letterSpacing: t.tracking.overlineWide }]}>Session complete</Txt>
        <Txt serif style={{ fontSize: t.fontSize.countLg, lineHeight: t.fontSize.countLg, color: t.colors.textPrimary, marginTop: 14 }}>
          108
        </Txt>
        <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, marginTop: 6 }}>
          chants · Om Namah Shivaya
        </Txt>

        <View style={{ marginTop: 30 }}>
          <StatRow
            stats={[
              { value: '24', unit: 'min', label: 'Time' },
              { value: '1', label: 'Mala' },
              { value: '292', label: 'Today' },
            ]}
          />
        </View>

        <View style={[styles.streakPill, { backgroundColor: t.colors.successBg, borderColor: t.colors.successBorder }]}>
          <Flame size={14} color={t.colors.success} strokeWidth={2} />
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.mdl, color: t.colors.success }}>
            12-day streak kept
          </Txt>
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="Done" onPress={() => nav.navigate('Main')} />
        <Button label="Chant one more mala" variant="ghost" onPress={() => nav.navigate('Session')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center' },
  top: { alignItems: 'center', marginTop: 40 },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  actions: { marginTop: 'auto', width: '100%', gap: 10 },
});
