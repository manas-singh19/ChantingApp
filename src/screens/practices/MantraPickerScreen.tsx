/** 3b · Mantra picker — sheet with search + radio list */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomSheet, Txt, ListGroup, RadioRow } from '../../components';
import { Search, Plus } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { MANTRAS } from '../../data/mock';

export default function MantraPickerScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const [selected, setSelected] = React.useState('Gayatri Mantra');

  return (
    <BottomSheet onClose={() => nav.goBack()}>
      <Txt serif style={{ fontSize: t.fontSize.d6xl, color: t.colors.textPrimary }}>Choose a mantra</Txt>

      <View style={[styles.search, { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.sm }]}>
        <Search size={16} color={t.colors.textSecondary} />
        <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textTertiary }}>Search mantras</Txt>
      </View>

      <ListGroup style={{ marginTop: 14 }}>
        {MANTRAS.map((m, i) => (
          <RadioRow
            key={m.name}
            title={m.name}
            subtitle={m.devanagari}
            selected={selected === m.name}
            onPress={() => setSelected(m.name)}
            divider={i < MANTRAS.length - 1}
          />
        ))}
      </ListGroup>

      <View style={[styles.add, { borderColor: t.colors.dashedBorder, borderRadius: t.radii.input }]}>
        <Plus size={16} color={t.colors.accent} strokeWidth={2} />
        <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.basel, color: t.colors.textPrimary }}>
          Add your own mantra
        </Txt>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  search: {
    marginTop: 14,
    height: 44,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
  },
  add: {
    marginTop: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
});
