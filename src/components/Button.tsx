/**
 * Buttons.
 *  - <Button>          primary — 54px, ink bg, inverse text.
 *  - variant="ghost"   text-only secondary in muted grey.
 *  - variant="light"   ivory button used on dark feature screens.
 *  - variant="danger"  destructive text.
 */
import React from 'react';
import {
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
  View,
} from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';

type Variant = 'primary' | 'ghost' | 'light' | 'danger';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
  right?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  style,
  right,
}) => {
  const t = useTheme();

  const bg =
    variant === 'primary'
      ? t.colors.primaryBg
      : variant === 'light'
      ? '#F7F4EE'
      : 'transparent';

  const textColor =
    variant === 'primary'
      ? t.colors.primaryText
      : variant === 'light'
      ? '#1A1714'
      : variant === 'danger'
      ? t.colors.danger
      : t.colors.textSecondary;

  const solid = variant === 'primary' || variant === 'light';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          height: t.layout.buttonHeight,
          borderRadius: t.radii.button,
          backgroundColor: bg,
          opacity: pressed ? 0.85 : 1,
        },
        style,
      ]}>
      <View style={styles.row}>
        <Txt
          style={{
            fontFamily: solid ? fontFamily.semibold : fontFamily.semibold,
            fontSize: solid ? t.fontSize.xl : t.fontSize.lg,
            color: textColor,
          }}>
          {label}
        </Txt>
        {right}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
