/**
 * RadioRow — a selectable list row with a title, optional subtitle
 * (e.g. Devanagari), and a trailing radio circle. Selected = accent circle
 * with a white check; unselected = hollow bordered circle.
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';
import { ListRow } from './Card';
import { CheckSmall } from './icons';

export const RadioDot: React.FC<{ selected?: boolean }> = ({ selected }) => {
  const t = useTheme();
  if (selected) {
    return (
      <View
        style={[
          styles.dot,
          { backgroundColor: t.colors.accent, borderWidth: 0 },
        ]}>
        <CheckSmall size={11} color="#fff" />
      </View>
    );
  }
  return (
    <View style={[styles.dot, { borderWidth: 1.5, borderColor: t.colors.radioOff }]} />
  );
};

export const RadioRow: React.FC<{
  title: string;
  subtitle?: string;
  selected?: boolean;
  onPress?: () => void;
  divider?: boolean;
}> = ({ title, subtitle, selected, onPress, divider }) => {
  const t = useTheme();
  return (
    <ListRow onPress={onPress} divider={divider} paddingVertical={13}>
      <View style={styles.text}>
        <Txt
          style={{
            fontFamily: selected ? fontFamily.semibold : fontFamily.regular,
            fontSize: t.fontSize.lgl,
            color: t.colors.textPrimary,
          }}>
          {title}
        </Txt>
        {subtitle ? (
          <Txt style={{ fontSize: t.fontSize.md, color: t.colors.textSecondary }}>
            {subtitle}
          </Txt>
        ) : null}
      </View>
      <RadioDot selected={selected} />
    </ListRow>
  );
};

const styles = StyleSheet.create({
  text: { flex: 1, gap: 1 },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
