/**
 * Screen — page shell. Fills the app background, applies safe-area insets,
 * and (optionally) scrolls. `bg` overrides the surface for the dark feature
 * screens (focus mode, milestone). `bottomNav` reserves room for the tab bar.
 */
import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ViewStyle,
  StatusBar,
  StyleProp,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, layout } from '../theme';

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  wide?: boolean; // 28px horizontal padding instead of 24px
  bg?: string; // override background (dark feature screens)
  bottomNav?: boolean; // reserve space for the bottom tab bar
  center?: boolean; // center content vertically (celebration screens)
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  topInset?: boolean; // apply safe-area top padding (default true)
  topPad?: number; // extra top spacing beyond the safe-area inset
  barStyle?: 'light-content' | 'dark-content';
}

export const Screen: React.FC<ScreenProps> = ({
  children,
  scroll,
  padded = true,
  wide,
  bg,
  bottomNav,
  center,
  style,
  contentStyle,
  topInset = true,
  topPad,
  barStyle,
}) => {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const background = bg ?? t.colors.bg;
  const padX = padded ? (wide ? layout.screenPadXWide : layout.screenPadX) : 0;

  const pad: ViewStyle = {
    paddingHorizontal: padX,
    paddingTop: topInset ? insets.top + (topPad ?? layout.tabScreenTop) : 0,
    paddingBottom: bottomNav ? layout.bottomNavHeight + insets.bottom : insets.bottom,
  };

  const inner = (
    <View
      style={[
        { flex: scroll ? undefined : 1 },
        center && styles.center,
        contentStyle,
      ]}>
      {children}
    </View>
  );

  return (
    <View style={[styles.fill, { backgroundColor: background }, style]}>
      <StatusBar
        barStyle={barStyle ?? (t.isDark ? 'light-content' : 'dark-content')}
        backgroundColor="transparent"
        translucent
      />
      {scroll ? (
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[pad, { flexGrow: 1 }, center && styles.center]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fill, pad]}>{inner}</View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
});
