import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  // Auth & onboarding
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  Onboarding: undefined;
  ReminderMock: undefined;
  // Main tab shell
  Main: undefined;
  // Session flow
  MantraAudioGuide: undefined;
  Session: { noisy?: boolean } | undefined;
  FocusMode: undefined;
  SessionComplete: undefined;
  Milestone: undefined;
  // History
  History: undefined;
  WeeklyInsights: undefined;
  // Practices
  CreatePractice: undefined;
  PracticeCreated: undefined;
  // Profile
  EditProfile: undefined;
  Preferences: undefined;
  // Modal sheets
  MantraPicker: undefined;
  GraceDay: undefined;
  EditSession: { id?: string; mantra?: string; count?: number } | undefined;
  MalaComplete: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Practices: undefined;
  Profile: undefined;
};

export type Nav = NativeStackNavigationProp<RootStackParamList>;
