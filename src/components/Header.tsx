/**
 * Header helpers.
 *  - <BackButton>   the 22px back chevron used across stacked screens.
 *  - <ScreenHeader> back chevron on the left with an optional right action
 *    (e.g. "Save").
 */
import React from 'react';
import { Pressable, View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';
import { ChevronLeft } from './icons';

export const BackButton: React.FC<{
  onPress?: () => void;
  color?: string;
  style?: StyleProp<ViewStyle>;
}> = ({ onPress, color, style }) => {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} hitSlop={12} style={style}>
      <ChevronLeft size={22} color={color ?? t.colors.textPrimary} />
    </Pressable>
  );
};

export const ScreenHeader: React.FC<{
  onBack?: () => void;
  rightLabel?: string;
  onRight?: () => void;
  rightColor?: string;
  center?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}> = ({ onBack, rightLabel, onRight, rightColor, center, style }) => {
  const t = useTheme();
  return (
    <View style={[styles.row, style]}>
      <BackButton onPress={onBack} />
      {center ? <View style={styles.center}>{center}</View> : null}
      {rightLabel ? (
        <Pressable onPress={onRight} hitSlop={10}>
          <Txt
            style={{
              fontFamily: fontFamily.semibold,
              fontSize: t.fontSize.lg,
              color: rightColor ?? t.colors.accent,
            }}>
            {rightLabel}
          </Txt>
        </Pressable>
      ) : (
        center && <View style={{ width: 22 }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  center: { flex: 1, alignItems: 'center' },
});
