/**
 * Surfaces & list rows.
 *  - <Card>       white/surface card, 1px border, radius 18 by default.
 *  - <ListGroup>  card that clips its children into hairline-divided rows.
 *  - <ListRow>    a single row with optional divider, press handling.
 *  - <Divider>    the 0.5px inner hairline.
 */
import React from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { useTheme } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  padding?: number;
  dashed?: boolean;
  feature?: boolean; // dark inverse feature surface
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  radius,
  padding,
  dashed,
  feature,
  elevated,
}) => {
  const t = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: feature ? t.colors.feature : t.colors.surface,
          borderRadius: radius ?? t.radii.card,
          borderWidth: dashed ? 1.5 : feature ? 0 : 1,
          borderColor: dashed ? t.colors.dashedBorder : t.colors.border,
          borderStyle: dashed ? 'dashed' : 'solid',
          padding,
        },
        elevated && t.shadow.card,
        style,
      ]}>
      {children}
    </View>
  );
};

export const ListGroup: React.FC<{
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}> = ({ children, style }) => {
  const t = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: t.colors.surface,
          borderRadius: t.radii.card,
          borderWidth: 1,
          borderColor: t.colors.border,
          overflow: 'hidden',
        },
        style,
      ]}>
      {children}
    </View>
  );
};

interface ListRowProps {
  children: React.ReactNode;
  onPress?: () => void;
  divider?: boolean;
  style?: StyleProp<ViewStyle>;
  paddingVertical?: number;
  paddingHorizontal?: number;
}

export const ListRow: React.FC<ListRowProps> = ({
  children,
  onPress,
  divider,
  style,
  paddingVertical = 14,
  paddingHorizontal = 18,
}) => {
  const t = useTheme();
  const content = (
    <View
      style={[
        styles.row,
        {
          paddingVertical,
          paddingHorizontal,
          borderBottomWidth: divider ? StyleSheet.hairlineWidth * 1.5 : 0,
          borderBottomColor: t.colors.divider,
        },
        style,
      ]}>
      {children}
    </View>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} android_ripple={{ color: t.colors.divider }}>
        {content}
      </Pressable>
    );
  }
  return content;
};

export const Divider: React.FC<{ style?: StyleProp<ViewStyle>; vertical?: boolean }> = ({
  style,
  vertical,
}) => {
  const t = useTheme();
  return (
    <View
      style={[
        vertical
          ? { width: 1, backgroundColor: t.colors.divider }
          : { height: 1, backgroundColor: t.colors.divider },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
