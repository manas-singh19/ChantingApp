/** 6b · Mala complete — sheet over the session (bell + long haptic moment) */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomSheet, Txt, Button } from '../../components';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

export default function MalaCompleteScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();

  return (
    <BottomSheet onClose={() => nav.goBack()}>
      <View style={styles.center}>
        <View style={[styles.medal, { backgroundColor: t.colors.feature }]}>
          <Txt serif style={{ fontSize: 30, color: t.colors.featureAccent }}>108</Txt>
        </View>
        <Txt serif style={{ fontSize: t.fontSize.d8xl, color: t.colors.textPrimary, marginTop: 18 }}>
          Mala complete
        </Txt>
        <Txt style={[styles.body, { color: t.colors.textSecondary }]}>
          A soft bell and a long haptic mark the moment — no need to look at the screen.
        </Txt>
        <View style={styles.actions}>
          <Button label="Begin mala 3" onPress={() => nav.goBack()} />
          <Button label="Finish session" variant="ghost" onPress={() => nav.navigate('SessionComplete')} />
        </View>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  medal: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1A1714',
    shadowOpacity: 0.2,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: 14.5,
    marginTop: 8,
    lineHeight: 22,
    textAlign: 'center',
    maxWidth: 280,
  },
  actions: { marginTop: 24, width: '100%', gap: 10 },
});
