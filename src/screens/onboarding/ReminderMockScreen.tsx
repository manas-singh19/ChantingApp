/** 4f · Daily reminder — iOS lock-screen notification mock */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt, Om } from '../../components';
import { Lock } from '../../components/icons';
import { fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

const IVORY = '#F7F4EE';

export default function ReminderMockScreen() {
  const nav = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={() => nav.navigate('Main')}
      style={[styles.fill, { paddingTop: insets.top + 70, paddingBottom: insets.bottom + 24 }]}>
      <Txt style={{ fontFamily: fontFamily.semibold, fontSize: 20, color: 'rgba(247,244,238,0.8)' }}>
        Saturday, July 5
      </Txt>
      <Txt
        style={{
          fontFamily: fontFamily.bold,
          fontSize: 88,
          color: IVORY,
          lineHeight: 92,
          marginTop: 2,
          letterSpacing: 1,
        }}>
        6:00
      </Txt>

      <View style={styles.card}>
        <View style={styles.appIcon}>
          <Om size={22} color={IVORY} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <View style={styles.cardHead}>
            <Txt style={{ fontFamily: fontFamily.semibold, fontSize: 15, color: IVORY }}>chanting</Txt>
            <Txt style={{ fontSize: 12, color: 'rgba(247,244,238,0.55)' }}>now</Txt>
          </View>
          <Txt style={{ fontSize: 14, color: 'rgba(247,244,238,0.92)', lineHeight: 20 }}>
            Time for your morning practice. 108 chants today keeps your 12-day streak alive. 🪷
          </Txt>
        </View>
      </View>

      <View style={styles.footer}>
        <Lock size={20} color="rgba(247,244,238,0.7)" />
        <Txt style={{ fontSize: 13, color: 'rgba(247,244,238,0.55)' }}>Swipe up to open</Txt>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
    backgroundColor: '#2A2018',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    marginTop: 52,
    borderRadius: 22,
    backgroundColor: 'rgba(247,244,238,0.16)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.14)',
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  appIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#1A1714',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  footer: { marginTop: 'auto', alignItems: 'center', gap: 10 },
});
