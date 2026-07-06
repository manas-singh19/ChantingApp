/**
 * Root stack. Auth → onboarding → the tab shell, plus every detail screen and
 * the transparent-modal sheets (mantra picker, grace day, edit session, mala
 * complete). The navigator theme follows the app's light/dark theme so there's
 * no white flash between transitions.
 */
import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
  Theme as NavTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { TabNavigator } from './TabNavigator';
import { useTheme } from '../theme';
import {
  LoginScreen,
  SignUpScreen,
  ForgotPasswordScreen,
  OnboardingScreen,
  ReminderMockScreen,
  SessionScreen,
  FocusModeScreen,
  SessionCompleteScreen,
  MilestoneScreen,
  MalaCompleteScreen,
  GraceDayScreen,
  MantraAudioGuideScreen,
  HistoryScreen,
  WeeklyInsightsScreen,
  EditSessionScreen,
  CreatePracticeScreen,
  MantraPickerScreen,
  PracticeCreatedScreen,
  EditProfileScreen,
  PreferencesScreen,
} from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const t = useTheme();

  const navTheme: NavTheme = {
    ...(t.isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(t.isDark ? DarkTheme : DefaultTheme).colors,
      background: t.colors.bg,
      card: t.colors.bg,
      text: t.colors.textPrimary,
      border: t.colors.border,
      primary: t.colors.accent,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: t.colors.bg },
        }}>
        {/* Auth & onboarding */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen
          name="ReminderMock"
          component={ReminderMockScreen}
          options={{ contentStyle: { backgroundColor: '#2A2018' } }}
        />

        {/* Tab shell */}
        <Stack.Screen name="Main" component={TabNavigator} />

        {/* Session flow */}
        <Stack.Screen name="MantraAudioGuide" component={MantraAudioGuideScreen} />
        <Stack.Screen name="Session" component={SessionScreen} />
        <Stack.Screen
          name="FocusMode"
          component={FocusModeScreen}
          options={{ contentStyle: { backgroundColor: '#0F0D0B' }, animation: 'fade' }}
        />
        <Stack.Screen name="SessionComplete" component={SessionCompleteScreen} />
        <Stack.Screen
          name="Milestone"
          component={MilestoneScreen}
          options={{ contentStyle: { backgroundColor: '#1A1714' }, animation: 'fade' }}
        />

        {/* History */}
        <Stack.Screen name="History" component={HistoryScreen} />
        <Stack.Screen name="WeeklyInsights" component={WeeklyInsightsScreen} />

        {/* Practices */}
        <Stack.Screen name="CreatePractice" component={CreatePracticeScreen} />
        <Stack.Screen name="PracticeCreated" component={PracticeCreatedScreen} />

        {/* Profile */}
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Preferences" component={PreferencesScreen} />

        {/* Transparent-modal sheets */}
        <Stack.Group
          screenOptions={{
            presentation: 'transparentModal',
            animation: 'fade',
            contentStyle: { backgroundColor: 'transparent' },
          }}>
          <Stack.Screen name="MantraPicker" component={MantraPickerScreen} />
          <Stack.Screen name="GraceDay" component={GraceDayScreen} />
          <Stack.Screen name="EditSession" component={EditSessionScreen} />
          <Stack.Screen name="MalaComplete" component={MalaCompleteScreen} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
