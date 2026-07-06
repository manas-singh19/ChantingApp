/**
 * Toggle — 46×28 pill switch. On = success green with a 24px white knob.
 */
import React from 'react';
import { Pressable, View, Animated } from 'react-native';
import { useTheme } from '../theme';

export const Toggle: React.FC<{
  value: boolean;
  onValueChange?: (v: boolean) => void;
}> = ({ value, onValueChange }) => {
  const t = useTheme();
  const anim = React.useRef(new Animated.Value(value ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(anim, {
      toValue: value ? 1 : 0,
      duration: 160,
      useNativeDriver: false,
    }).start();
  }, [value, anim]);

  const { toggleWidth, toggleHeight, toggleKnob } = t.layout;
  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, toggleWidth - toggleKnob - 2],
  });
  const bg = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [t.colors.toggleOff, t.colors.toggleOn],
  });

  return (
    <Pressable onPress={() => onValueChange?.(!value)} hitSlop={6}>
      <Animated.View
        style={{
          width: toggleWidth,
          height: toggleHeight,
          borderRadius: t.radii.pill,
          backgroundColor: bg,
          justifyContent: 'center',
        }}>
        <Animated.View
          style={{
            position: 'absolute',
            width: toggleKnob,
            height: toggleKnob,
            borderRadius: toggleKnob / 2,
            backgroundColor: t.colors.toggleKnob,
            transform: [{ translateX }],
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 3,
            shadowOffset: { width: 0, height: 1 },
            elevation: 2,
          }}
        />
      </Animated.View>
    </Pressable>
  );
};
