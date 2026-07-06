/** 4a · First-launch onboarding */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Screen,
  Txt,
  Button,
  Chip,
  Toggle,
  ListGroup,
  RadioRow,
} from '../../components';
import { Bell } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { MANTRAS } from '../../data/mock';
import { updateProfile } from '../../services/profile';

const TARGETS = ['27', '54', '108', '216'];

export default function OnboardingScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const [mantra, setMantra] = React.useState(MANTRAS[0].name);
  const [target, setTarget] = React.useState('108');
  const [remind, setRemind] = React.useState(true);

  const onBegin = async () => {
    await updateProfile({
      preferredMantra: mantra,
      dailyTarget: parseInt(target, 10),
      reminderOn: remind,
    });
    nav.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <Screen scroll wide topPad={48}>
      <Txt style={[t.text.overline]}>Welcome, Arjun</Txt>
      <Txt
        serif
        style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary, marginTop: 8, lineHeight: 42 }}>
        Set up your{'\n'}daily practice
      </Txt>
      <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, marginTop: 8, lineHeight: 22 }}>
        You can change all of this later in Profile.
      </Txt>

      <Txt style={[t.text.label, styles.section]}>Your mantra</Txt>
      <ListGroup>
        {MANTRAS.slice(0, 3).map((m, i) => (
          <RadioRow
            key={m.name}
            title={m.name}
            selected={mantra === m.name}
            onPress={() => setMantra(m.name)}
            divider={i < 2}
          />
        ))}
      </ListGroup>

      <Txt style={[t.text.label, styles.section]}>Daily target</Txt>
      <View style={styles.chips}>
        {TARGETS.map(v => (
          <Chip key={v} label={v} flex selected={target === v} onPress={() => setTarget(v)} />
        ))}
      </View>
      <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary, marginTop: 8 }}>
        108 = one full mala
      </Txt>

      <View style={[styles.reminder, { backgroundColor: t.colors.surface, borderColor: t.colors.border, borderRadius: t.radii.input }]}>
        <Bell size={18} color={t.colors.textPrimary} strokeWidth={1.7} />
        <View style={{ flex: 1 }}>
          <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textPrimary }}>Remind me daily</Txt>
          <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>6:00 AM</Txt>
        </View>
        <Toggle value={remind} onValueChange={setRemind} />
      </View>

      <Button label="Begin practice" style={{ marginTop: 28 }} onPress={onBegin} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 26 },
  chips: { flexDirection: 'row', gap: 8, marginTop: 10 },
  reminder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: 22,
  },
});
