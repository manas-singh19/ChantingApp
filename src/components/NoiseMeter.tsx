/**
 * NoiseMeter — the ambient-noise card shown at the bottom of a session.
 * Three states: quiet (green), moderate, too-noisy (red card + guidance).
 * Bars animate subtly to suggest a live mic level. The mic is never recorded.
 */
import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';
import { Mic } from './icons';

export type NoiseState = 'quiet' | 'moderate' | 'noisy';

const BAR_HEIGHTS = [8, 12, 10, 15, 11, 9, 13, 17, 12, 19, 14, 22];

export const NoiseMeter: React.FC<{ state?: NoiseState }> = ({
  state = 'quiet',
}) => {
  const t = useTheme();
  const noisy = state === 'noisy';

  const cardBg = noisy ? t.colors.dangerBg : t.colors.surface;
  const cardBorder = noisy ? t.colors.dangerBorder : t.colors.border;
  const titleColor = noisy ? t.colors.danger : t.colors.textPrimary;
  const statusColor = noisy ? t.colors.danger : t.colors.success;
  const statusText = noisy
    ? 'Too noisy'
    : state === 'moderate'
    ? 'Some noise'
    : 'Quiet — good to chant';

  // number of "lit" bars by state
  const lit = noisy ? 12 : state === 'moderate' ? 8 : 5;

  const pulse = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0, duration: 700, useNativeDriver: false }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const litColor = (i: number) => {
    if (noisy) return i < 6 ? t.colors.danger : i < 9 ? '#C97A3F' : '#E0B08C';
    if (i < lit - 1) return t.colors.success;
    if (i < lit) return '#8FB99A';
    return t.colors.progressTrack;
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: cardBg, borderColor: cardBorder, borderRadius: t.radii.card },
      ]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Mic size={15} color={titleColor} strokeWidth={1.8} />
          <Txt
            style={{
              fontFamily: fontFamily.semibold,
              fontSize: t.fontSize.md,
              color: titleColor,
            }}>
            Ambient noise
          </Txt>
        </View>
        <Txt
          style={{
            fontFamily: fontFamily.semibold,
            fontSize: t.fontSize.smd,
            color: statusColor,
          }}>
          {statusText}
        </Txt>
      </View>
      <View style={styles.bars}>
        {BAR_HEIGHTS.map((h, i) => {
          const active = i < lit;
          const animatedH = active
            ? pulse.interpolate({
                inputRange: [0, 1],
                outputRange: [h * 0.7, h],
              })
            : h;
          return (
            <Animated.View
              key={i}
              style={{
                flex: 1,
                height: animatedH,
                borderRadius: 2,
                backgroundColor: litColor(i),
              }}
            />
          );
        })}
      </View>
      {noisy ? (
        <Txt
          style={{
            fontSize: t.fontSize.smd,
            color: t.colors.textMuted,
            lineHeight: 18,
          }}>
          A quieter spot helps you keep focus — or plug in earphones with a
          background sound.
        </Txt>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { borderWidth: 1, paddingVertical: 14, paddingHorizontal: 18, gap: 9 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bars: { flexDirection: 'row', gap: 4, alignItems: 'flex-end', height: 22 },
});
