/**
 * Txt — the app's base text element. Defaults to Albert Sans + primary ink so
 * no screen ever falls back to the system font. `serif` swaps to Instrument
 * Serif for headings / numerals. `Om` renders the ॐ glyph in the serif face.
 */
import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme, fontFamily } from '../theme';

interface TxtProps extends TextProps {
  serif?: boolean;
}

export const Txt: React.FC<TxtProps> = ({ serif, style, ...rest }) => {
  const t = useTheme();
  return (
    <Text
      {...rest}
      style={[
        {
          fontFamily: serif ? fontFamily.serif : fontFamily.regular,
          color: t.colors.textPrimary,
          fontSize: t.fontSize.lg,
        },
        style,
      ]}
    />
  );
};

export const Om: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color,
}) => {
  const t = useTheme();
  return (
    <Text
      allowFontScaling={false}
      style={{
        fontFamily: fontFamily.serif,
        fontSize: size,
        lineHeight: size * 1.1,
        color: color ?? t.colors.accent,
      }}>
      ॐ
    </Text>
  );
};

export const styles = StyleSheet.create({});
