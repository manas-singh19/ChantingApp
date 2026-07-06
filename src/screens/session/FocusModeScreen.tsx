/** 6a · Focus mode — eyes-closed, tap-anywhere counting */
import React from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt, Om } from '../../components';
import { fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

const IVORY = '#F7F4EE';
const DIM = 10000; // ms of inactivity before the screen dims

export default function FocusModeScreen() {
  const nav = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const [count, setCount] = React.useState(89);
  const dim = React.useRef(new Animated.Value(1)).current;
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const wake = React.useCallback(() => {
    Animated.timing(dim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      Animated.timing(dim, { toValue: 0.45, duration: 1200, useNativeDriver: true }).start();
    }, DIM);
  }, [dim]);

  React.useEffect(() => {
    wake();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [wake]);

  const tap = () => {
    setCount(c => c + 1);
    wake();
  };

  const beads = Array.from({ length: 9 }, (_, i) => i < 7);

  return (
    <Pressable style={[styles.fill, { paddingTop: insets.top + 36 }]} onPress={tap}>
      <View style={styles.glow} />

      <View style={styles.header}>
        <Txt style={styles.headerLabel}>Focus mode</Txt>
        <Txt onPress={() => nav.goBack()} style={styles.exit}>
          Exit
        </Txt>
      </View>

      <Animated.View style={[styles.center, { opacity: dim }]}>
        <Om size={20} color="rgba(201,142,95,0.8)" />
        <Txt style={styles.count}>{count}</Txt>
        <Txt style={styles.of}>of 108 · mala 2</Txt>
        <View style={styles.beads}>
          {beads.map((lit, i) => (
            <View
              key={i}
              style={[
                styles.bead,
                { backgroundColor: lit ? '#C2571B' : 'rgba(247,244,238,0.15)' },
              ]}
            />
          ))}
        </View>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
        <Txt style={styles.instructions}>
          Tap anywhere on the screen to count.{'\n'}Volume buttons work too — chant with your eyes closed.
        </Txt>
        <View style={styles.hintPill}>
          <Txt style={styles.hintText}>Screen dims after 10s · haptic on every tap</Txt>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#0F0D0B', alignItems: 'center', paddingHorizontal: 28 },
  glow: {
    position: 'absolute',
    top: '30%',
    width: 460,
    height: 460,
    borderRadius: 230,
    backgroundColor: 'rgba(194,87,27,0.10)',
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  headerLabel: {
    fontFamily: fontFamily.semibold,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: 'rgba(247,244,238,0.35)',
  },
  exit: { fontFamily: fontFamily.semibold, fontSize: 13, color: 'rgba(247,244,238,0.45)' },
  center: { marginTop: 150, alignItems: 'center', gap: 14 },
  count: { fontFamily: fontFamily.serif, fontSize: 112, lineHeight: 116, color: IVORY },
  of: { fontSize: 13, color: 'rgba(247,244,238,0.4)' },
  beads: { flexDirection: 'row', gap: 5, marginTop: 10 },
  bead: { width: 7, height: 7, borderRadius: 4 },
  footer: { marginTop: 'auto', alignItems: 'center', gap: 14 },
  instructions: { fontFamily: fontFamily.regular, fontSize: 14, color: 'rgba(247,244,238,0.55)', textAlign: 'center', lineHeight: 22 },
  hintPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(247,244,238,0.08)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(247,244,238,0.1)',
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  hintText: { fontFamily: fontFamily.semibold, fontSize: 12.5, color: 'rgba(247,244,238,0.6)' },
});
