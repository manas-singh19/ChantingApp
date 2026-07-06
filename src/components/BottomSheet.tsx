/**
 * BottomSheet — a slide-up sheet over a dimmed backdrop, matching the design's
 * modal pattern (rounded 28px top corners, grab handle, scrim tap to dismiss).
 * Rendered inside a transparent-modal navigation screen.
 */
import React from 'react';
import {
  View,
  Pressable,
  Animated,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

export const BottomSheet: React.FC<{
  children: React.ReactNode;
  onClose?: () => void;
  style?: StyleProp<ViewStyle>;
}> = ({ children, onClose, style }) => {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const slide = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.spring(slide, {
      toValue: 1,
      useNativeDriver: true,
      bounciness: 4,
      speed: 14,
    }).start();
  }, [slide]);

  const translateY = slide.interpolate({
    inputRange: [0, 1],
    outputRange: [600, 0],
  });

  return (
    <View style={styles.fill}>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: t.colors.scrim, opacity: slide },
        ]}>
        <Pressable style={styles.fill} onPress={onClose} />
      </Animated.View>
      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: t.colors.bg,
            borderTopLeftRadius: t.radii.sheet,
            borderTopRightRadius: t.radii.sheet,
            paddingBottom: 24 + insets.bottom,
            transform: [{ translateY }],
          },
          t.shadow.sheet,
          style,
        ]}>
        <View style={[styles.grip, { backgroundColor: t.colors.grip }]} />
        {children}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 28,
    paddingTop: 12,
  },
  grip: {
    width: 40,
    height: 5,
    borderRadius: 99,
    alignSelf: 'center',
    marginBottom: 18,
  },
});
