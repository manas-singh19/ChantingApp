/** 1b · Sign up */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Button, TextField, BackButton } from '../../components';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useAuth } from '../../context/AuthContext';

export default function SignUpScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { signUp, configured } = useAuth();
  const [name, setName] = React.useState(configured ? '' : 'Arjun Sharma');
  const [email, setEmail] = React.useState(configured ? '' : 'arjun@example.com');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const onSignUp = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    const { error: err } = await signUp(email.trim(), password, name.trim());
    setBusy(false);
    if (err) setError(err);
    else nav.navigate('Onboarding');
  };

  return (
    <Screen wide topPad={36}>
      <BackButton onPress={() => nav.goBack()} style={{ marginBottom: 26 }} />
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>
        Create account
      </Txt>
      <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, marginTop: 8, lineHeight: 22 }}>
        Your counts and streaks, saved everywhere.
      </Txt>

      <View style={styles.form}>
        <TextField label="Full name" value={name} onChangeText={setName} autoCapitalize="words" />
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <TextField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secure
          helper="At least 8 characters"
          focusedByDefault
        />
        {error ? (
          <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.danger }}>{error}</Txt>
        ) : null}
        <Button label={busy ? 'Creating…' : 'Create account'} style={{ marginTop: 16 }} onPress={onSignUp} />
      </View>

      <View style={styles.footer}>
        <Txt style={{ fontSize: t.fontSize.base, color: t.colors.textSecondary }}>
          Already have an account?{' '}
          <Txt
            onPress={() => nav.navigate('Login')}
            style={{ fontFamily: fontFamily.semibold, color: t.colors.accent, fontSize: t.fontSize.base }}>
            Sign in
          </Txt>
        </Txt>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: 12, marginTop: 36 },
  footer: { marginTop: 'auto', alignItems: 'center' },
});
