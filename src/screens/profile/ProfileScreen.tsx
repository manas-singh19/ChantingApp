/** 1f · Profile & settings  (+ appearance control for light / dark) */
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Txt, Card, StatCard, ListGroup, ListRow, Toggle } from '../../components';
import {
  NavUser,
  Globe,
  Sun,
  Moon,
  Bell,
  Logout,
  ChevronRight,
} from '../../components/icons';
import { useTheme, fontFamily, useThemeMode, ThemeMode } from '../../theme';
import { Nav } from '../../navigation/types';
import { useAuth } from '../../context/AuthContext';
import { useFocusAsync } from '../../hooks/useAsync';
import { getProfile, updateProfile } from '../../services/profile';
import { getStats } from '../../services/sessions';

function SettingRow({
  icon,
  label,
  value,
  right,
  danger,
  divider,
  onPress,
  noChevron,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  right?: React.ReactNode;
  danger?: boolean;
  divider?: boolean;
  onPress?: () => void;
  noChevron?: boolean;
}) {
  const t = useTheme();
  return (
    <ListRow onPress={onPress} divider={divider} paddingVertical={15}>
      {icon}
      <Txt style={{ flex: 1, fontFamily: fontFamily.regular, fontSize: t.fontSize.lgl, color: danger ? t.colors.danger : t.colors.textPrimary }}>
        {label}
      </Txt>
      {value ? <Txt style={{ fontSize: t.fontSize.base, color: t.colors.textSecondary }}>{value}</Txt> : null}
      {right}
      {onPress && !right && !noChevron ? <ChevronRight size={14} color={t.colors.textTertiary} /> : null}
    </ListRow>
  );
}

const MODE_LABEL: Record<ThemeMode, string> = { system: 'System', light: 'Light', dark: 'Dark' };
const NEXT_MODE: Record<ThemeMode, ThemeMode> = { system: 'light', light: 'dark', dark: 'system' };

export default function ProfileScreen() {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const { mode, setMode } = useThemeMode();
  const { signOut } = useAuth();
  const { data: profile } = useFocusAsync(getProfile);
  const { data: stats } = useFocusAsync(getStats);
  const [remind, setRemind] = React.useState(true);

  React.useEffect(() => {
    if (profile) setRemind(profile.reminderOn);
  }, [profile]);

  const onLogout = async () => {
    await signOut();
    nav.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  const toggleRemind = (v: boolean) => {
    setRemind(v);
    updateProfile({ reminderOn: v });
  };

  const effects = `${profile?.backgroundSound ?? 'Temple bell'} · ${
    profile?.hapticOn === false ? 'Silent' : 'Haptic'
  }`;

  return (
    <Screen scroll bottomNav>
      <Txt serif style={{ fontSize: t.fontSize.d8xl, color: t.colors.textPrimary }}>Profile</Txt>

      {/* identity card */}
      <Card radius={t.radii.cardLg} style={styles.identity}>
        <View style={[styles.avatar, { backgroundColor: t.colors.accentTint }]}>
          <Txt serif style={{ fontSize: t.fontSize.d5xl, color: t.colors.accent }}>{profile?.initials ?? '··'}</Txt>
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.d2xl, color: t.colors.textPrimary }}>{profile?.name ?? ' '}</Txt>
          <Txt style={{ fontSize: t.fontSize.mdl, color: t.colors.textSecondary }}>{profile?.email ?? ' '}</Txt>
          <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>Member since {profile?.memberSince ?? '—'}</Txt>
        </View>
        <Pressable onPress={() => nav.navigate('EditProfile')} hitSlop={8}>
          <Txt style={{ fontFamily: fontFamily.semibold, fontSize: t.fontSize.mdl, color: t.colors.accent }}>Edit</Txt>
        </Pressable>
      </Card>

      {/* lifetime stats */}
      <View style={styles.stats}>
        <StatCard value={stats?.allTime ?? '0'} label="Chants" size={t.fontSize.d4xl} />
        <StatCard value={String(stats?.malas ?? 0)} label="Malas" size={t.fontSize.d4xl} />
        <StatCard value={String(stats?.streak ?? 0)} label="Day streak" size={t.fontSize.d4xl} />
      </View>

      {/* settings */}
      <ListGroup style={{ marginTop: 18 }}>
        <SettingRow
          icon={<NavUser size={19} color={t.colors.textPrimary} />}
          label="Edit profile"
          divider
          onPress={() => nav.navigate('EditProfile')}
        />
        <SettingRow
          icon={<Globe size={19} color={t.colors.textPrimary} />}
          label="Language"
          value={profile?.language ?? 'English'}
          divider
          onPress={() => nav.navigate('Preferences')}
        />
        <SettingRow
          icon={<Sun size={19} color={t.colors.textPrimary} />}
          label="Chanting effects"
          value={effects}
          divider
          onPress={() => nav.navigate('Preferences')}
        />
        <SettingRow
          icon={<Moon size={19} color={t.colors.textPrimary} />}
          label="Appearance"
          value={MODE_LABEL[mode]}
          divider
          onPress={() => setMode(NEXT_MODE[mode])}
        />
        <SettingRow
          icon={<Bell size={19} color={t.colors.textPrimary} strokeWidth={1.7} />}
          label="Daily reminder"
          divider
          right={<Toggle value={remind} onValueChange={toggleRemind} />}
        />
        <SettingRow
          icon={<Logout size={19} color={t.colors.danger} strokeWidth={1.7} />}
          label="Log out"
          danger
          noChevron
          onPress={onLogout}
        />
      </ListGroup>

      <Txt style={[styles.version, { color: t.colors.textTertiary }]}>chanting v1.0 · iOS &amp; Android</Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  identity: { marginTop: 18, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center' },
  stats: { flexDirection: 'row', gap: 10, marginTop: 12 },
  version: { textAlign: 'center', fontSize: 12, marginTop: 16 },
});
