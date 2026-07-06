/** 1h · Preferences — language + chanting effects */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Screen,
  Txt,
  ListGroup,
  ListRow,
  RadioRow,
  Chip,
  Toggle,
} from '../../components';
import { BackButton } from '../../components/Header';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { LANGUAGES } from '../../data/mock';
import { useAsync } from '../../hooks/useAsync';
import { getProfile, updateProfile } from '../../services/profile';

const SOUNDS = ['Temple bell', 'Tanpura', 'Silence'];

export default function PreferencesScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { data: profile } = useAsync(getProfile);
  const [lang, setLang] = React.useState('English');
  const [sound, setSound] = React.useState('Temple bell');
  const [haptic, setHaptic] = React.useState(true);
  const [ripple, setRipple] = React.useState(true);

  React.useEffect(() => {
    if (!profile) return;
    setLang(profile.language);
    setSound(profile.backgroundSound);
    setHaptic(profile.hapticOn);
    setRipple(profile.rippleOn);
  }, [profile]);

  const pickLang = (v: string) => {
    setLang(v);
    updateProfile({ language: v });
  };
  const pickSound = (v: string) => {
    setSound(v);
    updateProfile({ backgroundSound: v });
  };
  const pickHaptic = (v: boolean) => {
    setHaptic(v);
    updateProfile({ hapticOn: v });
  };
  const pickRipple = (v: boolean) => {
    setRipple(v);
    updateProfile({ rippleOn: v });
  };

  return (
    <Screen scroll wide topPad={36}>
      <BackButton onPress={() => nav.goBack()} style={{ marginBottom: 26 }} />
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>Preferences</Txt>

      <Txt style={[t.text.sectionLabel, { marginTop: 28 }]}>App language</Txt>
      <ListGroup style={{ marginTop: 10 }}>
        {LANGUAGES.map((l, i) => (
          <RadioRow
            key={l.label}
            title={l.sub ? `${l.label}  ·  ${l.sub}` : l.label}
            selected={lang === l.label}
            onPress={() => pickLang(l.label)}
            divider={i < LANGUAGES.length - 1}
          />
        ))}
      </ListGroup>

      <Txt style={[t.text.sectionLabel, { marginTop: 26 }]}>Chanting effects</Txt>
      <ListGroup style={{ marginTop: 10 }}>
        <ListRow divider style={styles.soundRow}>
          <View style={{ gap: 10, width: '100%' }}>
            <Txt style={{ fontSize: t.fontSize.lgl, color: t.colors.textPrimary }}>Background sound</Txt>
            <View style={styles.chips}>
              {SOUNDS.map(s => (
                <Chip key={s} label={s} pill selected={sound === s} onPress={() => pickSound(s)} />
              ))}
            </View>
          </View>
        </ListRow>
        <ListRow divider>
          <Txt style={{ flex: 1, fontSize: t.fontSize.lgl, color: t.colors.textPrimary }}>Haptic on each tap</Txt>
          <Toggle value={haptic} onValueChange={pickHaptic} />
        </ListRow>
        <ListRow>
          <Txt style={{ flex: 1, fontSize: t.fontSize.lgl, color: t.colors.textPrimary }}>Ripple animation on tap</Txt>
          <Toggle value={ripple} onValueChange={pickRipple} />
        </ListRow>
      </ListGroup>

      <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary, marginTop: 14, lineHeight: 19 }}>
        Effects play only during a session. Sound respects the silent switch.
      </Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  soundRow: { alignItems: 'flex-start' },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});
