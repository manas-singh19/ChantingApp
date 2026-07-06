/** 5c · Grace day — streak forgiveness sheet */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomSheet, Txt, Button } from '../../components';
import { FlameDrop } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';

export default function GraceDayScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();

  return (
    <BottomSheet onClose={() => nav.goBack()}>
      <View style={styles.center}>
        <View style={[styles.icon, { backgroundColor: t.colors.successBg, borderColor: t.colors.successBorder }]}>
          <FlameDrop size={26} color={t.colors.success} strokeWidth={1.8} />
        </View>
        <Txt serif style={{ fontSize: t.fontSize.d8xl, color: t.colors.textPrimary, marginTop: 18, textAlign: 'center', lineHeight: 34 }}>
          You missed yesterday —{'\n'}your streak is safe
        </Txt>
        <Txt style={{ fontSize: t.fontSize.basel, color: t.colors.textSecondary, marginTop: 10, textAlign: 'center', lineHeight: 23, maxWidth: 290 }}>
          Use a grace day and your 12-day streak continues. You earn one grace day for every 7 days practiced.
        </Txt>

        <View style={[styles.pill, { backgroundColor: t.colors.surface, borderColor: t.colors.border }]}>
          <View style={styles.dots}>
            <View style={[styles.dot, { backgroundColor: t.colors.success }]} />
            <View style={[styles.dot, { backgroundColor: t.colors.success }]} />
            <View style={[styles.dot, styles.dotEmpty, { borderColor: t.colors.toggleOff }]} />
          </View>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.md, color: t.colors.textPrimary }}>
            2 grace days left
          </Txt>
        </View>

        <View style={styles.actions}>
          <Button label="Use a grace day" onPress={() => nav.goBack()} />
          <Button label="Let the streak reset" variant="ghost" onPress={() => nav.goBack()} />
        </View>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  icon: { width: 64, height: 64, borderRadius: 32, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  pill: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 99,
    paddingVertical: 9,
    paddingHorizontal: 18,
  },
  dots: { flexDirection: 'row', gap: 5 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  dotEmpty: { backgroundColor: 'transparent', borderWidth: 1.5 },
  actions: { marginTop: 26, width: '100%', gap: 10 },
});
