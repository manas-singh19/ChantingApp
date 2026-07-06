/** 1a · Login */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Screen,
  Txt,
  Om,
  Button,
  TextField,
} from '../../components';
import { Eye } from '../../components/icons';
import { useTheme, fontFamily } from '../../theme';
import { Nav } from '../../navigation/types';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { signIn, configured, session } = useAuth();
  const [email, setEmail] = React.useState(configured ? '' : 'arjun@example.com');
  const [password, setPassword] = React.useState(configured ? '' : 'password');
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  // auto-resume: an already–signed-in user skips straight to the app
  React.useEffect(() => {
    if (configured && session) nav.reset({ index: 0, routes: [{ name: 'Main' }] });
  }, [configured, session, nav]);

  const onSignIn = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    const { error: err } = await signIn(email.trim(), password);
    setBusy(false);
    if (err) setError(err);
    else nav.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <Screen wide topPad={72}>
      <View style={styles.logoBlock}>
        <View style={[styles.logo, { backgroundColor: t.colors.feature }]}>
          <Om size={30} color={t.colors.featureText} />
        </View>
        <Txt
          serif
          style={{ fontSize: t.fontSize.d13xl, color: t.colors.textPrimary, marginTop: 14 }}>
          chanting
        </Txt>
        <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, lineHeight: 22 }}>
          A quiet place to count your practice.
        </Txt>
      </View>

      <View style={styles.form}>
        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <TextField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secure
          right={<Eye size={20} color={t.colors.textSecondary} />}
        />
        <Txt
          onPress={() => nav.navigate('ForgotPassword')}
          style={[styles.forgot, { fontFamily: fontFamily.medium, color: t.colors.accent }]}>
          Forgot password?
        </Txt>
        {error ? (
          <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.danger, marginTop: 4 }}>{error}</Txt>
        ) : null}
        <Button label={busy ? 'Signing in…' : 'Sign in'} style={{ marginTop: 16 }} onPress={onSignIn} />
      </View>

      <View style={styles.footer}>
        <Txt style={{ fontSize: t.fontSize.base, color: t.colors.textSecondary }}>
          New here?{' '}
          <Txt
            onPress={() => nav.navigate('SignUp')}
            style={{ fontFamily: fontFamily.semibold, color: t.colors.accent, fontSize: t.fontSize.base }}>
            Create an account
          </Txt>
        </Txt>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoBlock: { alignItems: 'flex-start', gap: 10 },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: { gap: 12, marginTop: 52 },
  forgot: { alignSelf: 'flex-end', fontSize: 14, marginTop: 2 },
  footer: { marginTop: 'auto', alignItems: 'center' },
});
