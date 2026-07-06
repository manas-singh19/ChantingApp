/** 2a · Chanting session (tap to count) · 4b too-noisy meter state */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import {
  Screen,
  Txt,
  ChantCircle,
  ProgressBar,
  NoiseMeter,
} from '../../components';
import { BackButton } from '../../components/Header';
import { Undo, Moon } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav, RootStackParamList } from '../../navigation/types';
import { createSession } from '../../services/sessions';

const MALA = 108;
const MANTRA = 'Om Namah Shivaya';

function fmt(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function SessionScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'Session'>>();
  const noisy = route.params?.noisy;

  const [count, setCount] = React.useState(76);
  const [seconds, setSeconds] = React.useState(18 * 60 + 24);

  React.useEffect(() => {
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const tap = () => {
    setCount(c => {
      const next = c + 1;
      if (next >= MALA) {
        setTimeout(() => nav.navigate('MalaComplete'), 120);
        return MALA;
      }
      return next;
    });
  };

  const endSession = async () => {
    await createSession({
      mantra: MANTRA,
      count,
      malas: Math.max(1, Math.floor(count / MALA)),
      durationSeconds: seconds,
      noiseNote: noisy ? 'some noise' : 'quiet room',
    });
    nav.navigate('SessionComplete');
  };

  return (
    <Screen wide topPad={36}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <BackButton onPress={() => nav.goBack()} />
          <Pressable onPress={() => nav.navigate('FocusMode')} hitSlop={10}>
            <Moon size={20} color={t.colors.textPrimary} />
          </Pressable>
        </View>
        <Txt style={[t.text.sectionLabel]}>Session · {fmt(seconds)}</Txt>
        <Pressable onPress={endSession} hitSlop={10}>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.base, color: t.colors.danger }}>
            End
          </Txt>
        </Pressable>
      </View>

      <View style={styles.countBlock}>
        <Txt style={t.text.overline}>Mala 2 of 3</Txt>
        <Txt serif style={{ fontSize: t.fontSize.count, lineHeight: t.fontSize.count, color: t.colors.textPrimary }}>
          {count}
          <Txt serif style={{ fontSize: t.fontSize.d6xl, color: t.colors.textSecondary }}> / {MALA}</Txt>
        </Txt>
        <ProgressBar progress={count / MALA} width={180} />
      </View>

      <View style={styles.circleWrap}>
        <ChantCircle
          size={280}
          variant="dark"
          mantra="Om Namah Shivaya"
          onPress={tap}
          footer={
            <Txt
              style={{
                fontFamily: fontFamily.semibold,
                fontSize: t.fontSize.smd,
                letterSpacing: t.tracking.label,
                textTransform: 'uppercase',
                color: t.colors.featureTextDim,
                marginTop: 4,
              }}>
              Tap to count
            </Txt>
          }
        />
      </View>

      {/* floating undo pill — available throughout every session */}
      <Pressable
        onPress={() => setCount(c => Math.max(0, c - 1))}
        style={[styles.undo, { backgroundColor: t.colors.surface, borderColor: t.colors.border }, t.shadow.pill]}>
        <Undo size={13} color={t.colors.textPrimary} />
        <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.md, color: t.colors.textPrimary }}>
          −1
        </Txt>
      </Pressable>

      <View style={styles.meter}>
        <NoiseMeter state={noisy ? 'noisy' : 'quiet'} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  countBlock: { alignItems: 'center', gap: 8, marginTop: 46 },
  circleWrap: { alignItems: 'center', marginTop: 36 },
  undo: {
    position: 'absolute',
    top: 150,
    right: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  meter: { marginTop: 'auto' },
});
