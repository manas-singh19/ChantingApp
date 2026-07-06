/** 4d · Milestone celebration (full-screen dark) */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt, Button } from '../../components';
import { fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

const IVORY = '#F7F4EE';

export default function MilestoneScreen() {
  const nav = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.fill, { paddingTop: insets.top + 36, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.glow} />

      <View style={styles.medal}>
        <Txt style={styles.medalNum}>10K</Txt>
        <Txt style={styles.medalLabel}>Chants</Txt>
      </View>

      <Txt style={styles.title}>Ten thousand{'\n'}chants</Txt>
      <Txt style={styles.subtitle}>
        Reached on July 5, 2026 — 114 days of steady practice.
      </Txt>

      <View style={styles.actions}>
        <Button label="Keep going" variant="light" onPress={() => nav.navigate('Main')} />
        <Button label="Share" variant="ghost" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#1A1714', alignItems: 'center', paddingHorizontal: 28 },
  glow: {
    position: 'absolute',
    top: 120,
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: 'rgba(194,87,27,0.22)',
  },
  medal: {
    marginTop: 96,
    width: 148,
    height: 148,
    borderRadius: 74,
    backgroundColor: IVORY,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 24 },
    elevation: 16,
  },
  medalNum: { fontFamily: fontFamily.serif, fontSize: 44, lineHeight: 46, color: '#C2571B' },
  medalLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 10,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: '#8A8377',
  },
  title: {
    fontFamily: fontFamily.serif,
    fontSize: 36,
    lineHeight: 43,
    color: IVORY,
    marginTop: 42,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: 14.5,
    color: 'rgba(247,244,238,0.6)',
    marginTop: 12,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 270,
  },
  actions: { marginTop: 'auto', width: '100%', gap: 10 },
});
