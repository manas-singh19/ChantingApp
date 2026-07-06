/** 3c · Practice created — confirmation */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Button, StatRow } from '../../components';
import { Check } from '../../components/icons';
import { useTheme } from '../../theme';
import { Nav } from '../../navigation/types';

export default function PracticeCreatedScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();

  return (
    <Screen wide topPad={36} contentStyle={styles.content}>
      <View style={styles.top}>
        <View style={[styles.medal, { backgroundColor: t.colors.feature }, t.shadow.card]}>
          <Check size={30} color={t.colors.featureText} strokeWidth={2.4} />
        </View>
        <Txt serif style={{ fontSize: t.fontSize.d11xl, color: t.colors.textPrimary, marginTop: 28, textAlign: 'center', lineHeight: 40 }}>
          Morning Gayatri{'\n'}is ready
        </Txt>
        <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, marginTop: 10, textAlign: 'center', lineHeight: 22, maxWidth: 280 }}>
          1,008 chants over 9 days — about 112 a day. We'll remind you at 6:00 AM.
        </Txt>
        <View style={{ marginTop: 28 }}>
          <StatRow
            stats={[
              { value: '1,008', label: 'Target' },
              { value: '9', label: 'Days' },
              { value: '112', label: 'Per day', accent: true },
            ]}
          />
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="Start chanting now" onPress={() => nav.navigate('Session')} />
        <Button label="Back to practices" variant="ghost" onPress={() => nav.navigate('Main')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center' },
  top: { alignItems: 'center', marginTop: 54 },
  medal: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center' },
  actions: { marginTop: 'auto', width: '100%', gap: 10 },
});
