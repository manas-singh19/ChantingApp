/**
 * ThemeProvider — resolves the active theme (light/dark) from either the
 * user's explicit choice or the OS setting, persists the choice, and exposes
 * it through `useTheme()`.
 *
 *   const t = useTheme();            // full Theme (colours, spacing, text…)
 *   const { mode, setMode } = useThemeMode();  // 'light' | 'dark' | 'system'
 */
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { buildTheme, Theme, ThemeName } from './tokens';

export type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = '@chanting/theme-mode';

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  resolved: ThemeName;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');

  // Restore the saved preference on first mount.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(saved => {
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        setModeState(saved);
      }
    });
  }, []);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  };

  const resolved: ThemeName =
    mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;

  const toggle = () => setMode(resolved === 'dark' ? 'light' : 'dark');

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: buildTheme(resolved),
      mode,
      resolved,
      setMode,
      toggle,
    }),
    [resolved, mode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/** The full active theme — colours, spacing, radii, text presets, etc. */
export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx.theme;
}

/** The current mode plus setters, for the theme switcher UI. */
export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeMode must be used within a ThemeProvider');
  const { mode, resolved, setMode, toggle } = ctx;
  return { mode, resolved, setMode, toggle };
}
