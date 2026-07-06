/** 1c · Forgot password */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Button, TextField, BackButton } from '../../components';
import { Mail } from '../../components/icons';
import { useTheme } from '../../theme';
import { Nav } from '../../navigation/types';
import { useAuth } from '../../context/AuthContext';

export default function ForgotPasswordScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { resetPassword, configured } = useAuth();
  const [email, setEmail] = React.useState(configured ? '' : 'arjun@example.com');
  const [sent, setSent] = React.useState(false);

  const onSend = async () => {
    await resetPassword(email.trim());
    setSent(true);
    setTimeout(() => nav.goBack(), 800);
  };

  return (
    <Screen wide topPad={36}>
      <BackButton onPress={() => nav.goBack()} style={{ marginBottom: 26 }} />
      <Txt serif style={{ fontSize: t.fontSize.d12xl, color: t.colors.textPrimary }}>
        Reset password
      </Txt>
      <Txt style={{ fontSize: t.fontSize.lg, color: t.colors.textSecondary, marginTop: 8, lineHeight: 22 }}>
        Enter your email and we'll send you a link to set a new password.
      </Txt>

      <View style={styles.form}>
        <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" focusedByDefault />
        <Button label={sent ? 'Link sent ✓' : 'Send reset link'} style={{ marginTop: 16 }} onPress={onSend} />
      </View>

      <View style={[styles.info, { backgroundColor: t.colors.accentTint, borderRadius: t.radii.input }]}>
        <Mail size={18} color={t.colors.accent} strokeWidth={1.8} />
        <Txt style={{ flex: 1, fontSize: t.fontSize.mdl, color: t.colors.textMuted, lineHeight: 20 }}>
          The link expires in 30 minutes. Check spam if it doesn't arrive within a minute or two.
        </Txt>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { gap: 12, marginTop: 36 },
  info: {
    marginTop: 28,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
});
