/**
 * ChantCircle — the large circular chant surface.
 *  - variant="light"  dashboard "Continue chanting" card (white, dashed accent
 *    ring, mantra name + a dark pill).
 *  - variant="dark"   the session tap-to-count button (ink circle, dashed
 *    ivory ring, "Tap to count"). Every tap fires `onPress`.
 * A soft ripple animates outward on each tap when `ripple` is set.
 */
import React from 'react';
import { Pressable, View, Animated, StyleSheet } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt, Om } from './Text';

interface ChantCircleProps {
  size?: number;
  variant?: 'light' | 'dark';
  mantra: string;
  onPress?: () => void;
  footer?: React.ReactNode; // pill or label under the mantra
  bandInset?: number;
  dashInset?: number;
  ripple?: boolean;
}

export const ChantCircle: React.FC<ChantCircleProps> = ({
  size = 280,
  variant = 'dark',
  mantra,
  onPress,
  footer,
  bandInset = 10,
  dashInset = 22,
  ripple = true,
}) => {
  const t = useTheme();
  const dark = variant === 'dark';

  const bandColor = dark ? '#F7F4EE' : t.colors.bg;
  const centerColor = dark ? t.colors.feature : t.colors.surface;
  const dashedColor = dark ? t.colors.featureDashed : t.colors.accentSoft;
  const omColor = dark ? t.colors.featureAccent : t.colors.accent;
  const mantraColor = dark ? t.colors.featureText : t.colors.textPrimary;

  const rippleAnim = React.useRef(new Animated.Value(0)).current;
  const handlePress = () => {
    if (ripple) {
      rippleAnim.setValue(0);
      Animated.timing(rippleAnim, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }).start();
    }
    onPress?.();
  };

  return (
    <Pressable onPress={handlePress}>
      <View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: bandColor,
            borderWidth: dark ? 0 : 1,
            borderColor: t.colors.border,
          },
          dark ? t.shadow.button : t.shadow.card,
        ]}>
        {/* center disc (leaves the outer band visible) */}
        <View
          style={[
            StyleSheet.absoluteFill,
            {
              margin: bandInset,
              borderRadius: size / 2,
              backgroundColor: centerColor,
              borderWidth: dark ? 0 : 1,
              borderColor: '#EDE5D6',
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}>
          {/* dashed inner ring */}
          <View
            style={{
              position: 'absolute',
              top: dashInset - bandInset,
              left: dashInset - bandInset,
              right: dashInset - bandInset,
              bottom: dashInset - bandInset,
              borderRadius: size / 2,
              borderWidth: 1.5,
              borderColor: dashedColor,
              borderStyle: 'dashed',
            }}
          />
          {ripple ? (
            <Animated.View
              pointerEvents="none"
              style={{
                position: 'absolute',
                width: size * 0.5,
                height: size * 0.5,
                borderRadius: size * 0.25,
                backgroundColor: omColor,
                opacity: rippleAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.18, 0],
                }),
                transform: [
                  {
                    scale: rippleAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.4, 1.9],
                    }),
                  },
                ],
              }}
            />
          ) : null}
          <View style={styles.content}>
            <Om size={dark ? 17 : 15} color={omColor} />
            <Txt
              serif
              style={{
                fontSize: dark ? t.fontSize.d9xl : t.fontSize.d7xl,
                color: mantraColor,
                textAlign: 'center',
                lineHeight: (dark ? t.fontSize.d9xl : t.fontSize.d7xl) * 1.2,
                maxWidth: dark ? 200 : 190,
                marginTop: 4,
              }}>
              {mantra}
            </Txt>
            {footer ? <View style={{ marginTop: 6 }}>{footer}</View> : null}
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  content: { alignItems: 'center', justifyContent: 'center', gap: 4 },
});
