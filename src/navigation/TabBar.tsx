/**
 * Custom bottom tab bar — Instagram-iOS style: translucent bar, top hairline,
 * three unlabeled icons (Home / Practices compass / Profile). Active = filled,
 * inactive = stroke outline.
 */
import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, layout } from '../theme';
import { NavHome, NavCompass, NavUser } from '../components/icons';

const ICONS: Record<string, React.FC<any>> = {
  Dashboard: NavHome,
  Practices: NavCompass,
  Profile: NavUser,
};

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const t = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          height: layout.bottomNavHeight + insets.bottom,
          paddingBottom: insets.bottom,
          backgroundColor: t.colors.navBg,
          borderTopColor: t.colors.navBorder,
        },
      ]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const Icon = ICONS[route.name] ?? NavHome;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.tab} hitSlop={8}>
            <Icon size={layout.navIcon} color={t.colors.navIcon} active={focused} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    paddingTop: 12,
    paddingHorizontal: 34,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  tab: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
});
