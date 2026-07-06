/** 5b · Mantra audio guide — before a session */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Button, Card, Divider } from '../../components';
import { BackButton } from '../../components/Header';
import { Play } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

const WAVE = [10, 18, 26, 14, 30, 22, 34, 16, 24, 12, 28, 18, 22, 10, 26, 14];
const PLAYED = 7; // bars before the playhead

export default function MantraAudioGuideScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();

  return (
    <Screen wide topPad={36}>
      <BackButton onPress={() => nav.goBack()} style={{ marginBottom: 24 }} />
      <Txt style={t.text.overline}>Audio guide</Txt>
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary, marginTop: 8 }}>
        Om Namah Shivaya
      </Txt>

      <Card radius={t.radii.cardLg} style={styles.meaning}>
        <Txt serif style={{ fontSize: t.fontSize.d8xl, color: t.colors.textPrimary, textAlign: 'center' }}>
          ॐ नमः शिवाय
        </Txt>
        <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textMuted, textAlign: 'center', letterSpacing: 0.4 }}>
          om na·mah shi·vā·ya
        </Txt>
        <Divider />
        <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary, textAlign: 'center', lineHeight: 21 }}>
          "I bow to Shiva" — a salutation to the inner self. Emphasis falls gently on the second syllable of each word.
        </Txt>
      </Card>

      {/* player */}
      <Card feature radius={t.radii.cardLg} style={styles.player}>
        <View style={styles.wave}>
          {WAVE.map((h, i) => (
            <View
              key={i}
              style={{
                width: 3,
                height: h,
                borderRadius: 2,
                backgroundColor:
                  i < PLAYED - 1 ? t.colors.accent : i === PLAYED - 1 ? t.colors.accentSoft : 'rgba(247,244,238,0.25)',
              }}
            />
          ))}
        </View>
        <View style={styles.controls}>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.smd, color: t.colors.featureTextDim }}>0.75×</Txt>
          <View style={styles.playBtn}>
            <Play size={20} color="#1A1714" />
          </View>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.smd, color: t.colors.featureText }}>1×</Txt>
        </View>
        <View style={styles.times}>
          <Txt style={styles.timeText}>0:04</Txt>
          <Txt style={styles.timeText}>Recited by a temple priest · loops</Txt>
          <Txt style={styles.timeText}>0:09</Txt>
        </View>
      </Card>

      <Button label="Start chanting" style={{ marginTop: 'auto' }} onPress={() => nav.navigate('Session')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  meaning: { marginTop: 24, padding: 22, gap: 14 },
  player: { marginTop: 14, padding: 20, gap: 16 },
  wave: { flexDirection: 'row', gap: 3, alignItems: 'center', height: 36, justifyContent: 'center' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 28 },
  playBtn: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#F7F4EE', alignItems: 'center', justifyContent: 'center' },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  timeText: { fontFamily: fontFamily.regular, fontSize: 11.5, color: 'rgba(247,244,238,0.45)' },
});
