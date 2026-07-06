/** 6c · Edit / log a session — sheet from a history row */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { BottomSheet, Txt, SelectField, FieldLabel } from '../../components';
import { Info, Trash, ChevronDown } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav, RootStackParamList } from '../../navigation/types';
import { updateSession, deleteSession } from '../../services/sessions';

export default function EditSessionScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const params = useRoute<RouteProp<RootStackParamList, 'EditSession'>>().params;
  const [count, setCount] = React.useState(params?.count ?? 108);
  const mantra = params?.mantra ?? 'Gayatri Mantra';

  const onSave = async () => {
    if (params?.id) await updateSession(params.id, { count });
    nav.goBack();
  };
  const onDelete = async () => {
    if (params?.id) await deleteSession(params.id);
    nav.goBack();
  };

  return (
    <BottomSheet onClose={() => nav.goBack()}>
      <View style={styles.head}>
        <Txt serif style={{ fontSize: t.fontSize.d6xl, color: t.colors.textPrimary }}>Edit session</Txt>
        <Pressable onPress={onSave} hitSlop={10}>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.lg, color: t.colors.accent }}>Save</Txt>
        </Pressable>
      </View>
      <Txt style={{ fontSize: t.fontSize.md, color: t.colors.textSecondary, marginTop: 4 }}>
        Friday, July 4 · 6:12 AM
      </Txt>

      <View style={{ gap: 12, marginTop: 20 }}>
        <SelectField
          label="Mantra"
          value={mantra}
          focused
          onPress={() => nav.navigate('MantraPicker')}
        />

        <View style={styles.pairRow}>
          <View style={{ flex: 1, gap: 6 }}>
            <FieldLabel>Count</FieldLabel>
            <View style={[styles.stepper, { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.input }]}>
              <Txt style={{ fontSize: t.fontSize.xl, color: t.colors.textPrimary }}>{count}</Txt>
              <View style={styles.stepBtns}>
                <Pressable
                  onPress={() => setCount(c => Math.max(0, c - 1))}
                  style={[styles.stepBtn, { backgroundColor: t.colors.accentTint }]}>
                  <Txt style={{ fontSize: 18, color: t.colors.textMuted }}>−</Txt>
                </Pressable>
                <Pressable
                  onPress={() => setCount(c => c + 1)}
                  style={[styles.stepBtn, { backgroundColor: t.colors.accentTint }]}>
                  <Txt style={{ fontSize: 18, color: t.colors.textMuted }}>+</Txt>
                </Pressable>
              </View>
            </View>
          </View>
          <View style={{ flex: 1, gap: 6 }}>
            <FieldLabel>Time</FieldLabel>
            <View style={[styles.timeField, { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.input }]}>
              <Txt style={{ fontSize: t.fontSize.xl, color: t.colors.textPrimary }}>6:12 AM</Txt>
              <ChevronDown size={14} color={t.colors.textTertiary} />
            </View>
          </View>
        </View>

        <View style={styles.note}>
          <Info size={14} color={t.colors.accent} />
          <Txt style={{ flex: 1, fontSize: t.fontSize.smd, color: t.colors.textSecondary, lineHeight: 19 }}>
            Edits update your totals and streak. Chanted on a physical mala? Use "Log a session" from History to add it here.
          </Txt>
        </View>

        <View style={[styles.divider, { backgroundColor: t.colors.divider }]} />

        <Pressable onPress={onDelete} style={styles.delete}>
          <Trash size={15} color={t.colors.danger} />
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.basel, color: t.colors.danger }}>
            Delete this session
          </Txt>
        </Pressable>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pairRow: { flexDirection: 'row', gap: 12 },
  stepper: {
    height: 52,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 8,
  },
  stepBtns: { flexDirection: 'row', gap: 4 },
  stepBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  timeField: {
    height: 52,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  note: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  divider: { height: 1, marginTop: 4 },
  delete: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 6 },
});
