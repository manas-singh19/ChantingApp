/** 3a · Create practice form */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Screen,
  Txt,
  Button,
  TextField,
  SelectField,
  FieldLabel,
  SegmentedControl,
  Toggle,
} from '../../components';
import { BackButton } from '../../components/Header';
import { Bell, Info } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { createPractice } from '../../services/practices';

export default function CreatePracticeScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const [name, setName] = React.useState('Morning Gayatri');
  const [goal, setGoal] = React.useState('Total count');
  const [remind, setRemind] = React.useState(true);
  const [busy, setBusy] = React.useState(false);

  const onCreate = async () => {
    if (busy) return;
    setBusy(true);
    await createPractice({
      name: name.trim() || 'New practice',
      mantra: 'Gayatri Mantra',
      goalType: goal,
      target: 1008,
      durationDays: 9,
      reminderOn: remind,
    });
    setBusy(false);
    nav.navigate('PracticeCreated');
  };

  return (
    <Screen scroll wide topPad={36}>
      <BackButton onPress={() => nav.goBack()} style={{ marginBottom: 24 }} />
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>New practice</Txt>
      <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, marginTop: 6, lineHeight: 22 }}>
        Set your own mantra, target and pace.
      </Txt>

      <View style={{ gap: 16, marginTop: 28 }}>
        <TextField label="Practice name" value={name} onChangeText={setName} autoCapitalize="words" focusedByDefault />
        <SelectField label="Mantra" value="Gayatri Mantra" onPress={() => nav.navigate('MantraPicker')} />

        <View style={{ gap: 8 }}>
          <FieldLabel>Goal type</FieldLabel>
          <SegmentedControl
            options={['Total count', 'Daily count', 'Streak']}
            value={goal}
            onChange={setGoal}
          />
        </View>

        <View style={styles.pair}>
          <View style={{ flex: 1 }}>
            <SelectField label="Target" value="1,008 chants" onPress={() => {}} />
          </View>
          <View style={{ flex: 1 }}>
            <SelectField label="Duration" value="9 days" onPress={() => {}} />
          </View>
        </View>

        <View style={[styles.reminder, { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.input }]}>
          <Bell size={18} color={t.colors.textPrimary} strokeWidth={1.7} />
          <View style={{ flex: 1 }}>
            <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textPrimary }}>Daily reminder</Txt>
            <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>6:00 AM</Txt>
          </View>
          <Toggle value={remind} onValueChange={setRemind} />
        </View>

        <View style={styles.note}>
          <Info size={14} color={t.colors.accent} />
          <Txt style={{ flex: 1, fontSize: t.fontSize.smd, color: t.colors.textSecondary, lineHeight: 19 }}>
            That's about 112 chants a day — a little over one mala.
          </Txt>
        </View>
      </View>

      <Button label={busy ? 'Creating…' : 'Create practice'} style={{ marginTop: 24 }} onPress={onCreate} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  pair: { flexDirection: 'row', gap: 12 },
  reminder: { flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 1, paddingVertical: 14, paddingHorizontal: 16 },
  note: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
});
