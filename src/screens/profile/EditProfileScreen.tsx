/** 1g · Edit profile */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, TextField, SelectField, ScreenHeader } from '../../components';
import { Camera } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useAsync } from '../../hooks/useAsync';
import { getProfile, updateProfile } from '../../services/profile';

export default function EditProfileScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { data: profile } = useAsync(getProfile);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [mantra, setMantra] = React.useState('Om Namah Shivaya');

  React.useEffect(() => {
    if (!profile) return;
    setName(profile.name);
    setEmail(profile.email);
    setMantra(profile.preferredMantra);
  }, [profile]);

  const initials = profile?.initials ?? '··';

  const onSave = async () => {
    await updateProfile({ name: name.trim(), email: email.trim(), preferredMantra: mantra });
    nav.goBack();
  };

  return (
    <Screen scroll wide topPad={36}>
      <ScreenHeader onBack={() => nav.goBack()} rightLabel="Save" onRight={onSave} style={{ marginBottom: 26 }} />
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>Edit profile</Txt>

      <View style={styles.avatarWrap}>
        <View style={styles.avatarBox}>
          <View style={[styles.avatar, { backgroundColor: t.colors.accentTint }]}>
            <Txt serif style={{ fontSize: t.fontSize.d7xl, color: t.colors.accent }}>{initials}</Txt>
          </View>
          <View style={[styles.camera, { backgroundColor: t.colors.feature, borderColor: t.colors.bg }]}>
            <Camera size={14} color={t.colors.featureText} strokeWidth={1.8} />
          </View>
        </View>
      </View>

      <View style={{ gap: 12, marginTop: 30 }}>
        <TextField label="Full name" value={name} onChangeText={setName} autoCapitalize="words" />
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <SelectField label="Preferred mantra" value={mantra} onPress={() => nav.navigate('MantraPicker')} />
        <SelectField label="Daily target" value="108 chants · 1 mala" onPress={() => {}} />
      </View>

      <Txt style={[styles.changePw, { color: t.colors.danger }]}>Change password</Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignItems: 'center', marginTop: 28 },
  avatarBox: { position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center' },
  camera: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changePw: { marginTop: 'auto', textAlign: 'center', fontSize: 14, fontFamily: fontFamily.medium, paddingTop: 24 },
});
