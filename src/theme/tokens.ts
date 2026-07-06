/**
 * ─────────────────────────────────────────────────────────────────────────
 *  chanting · DESIGN TOKENS — the single source of truth
 * ─────────────────────────────────────────────────────────────────────────
 *  Every sizing, spacing, radius, font-size, font-family and colour used
 *  anywhere in the app is defined here. Screens never hard-code a value.
 *
 *  - Sizing / spacing / radii / font sizes / font families are shared across
 *    both themes (a mantra counter should feel identical in light and dark).
 *  - `lightColors` / `darkColors` hold the two colour palettes.
 *  - `buildTheme('light' | 'dark')` returns the full theme object that the
 *    rest of the app reads through `useTheme()`.
 *
 *  Values are lifted verbatim from the hi-fi design handoff. See
 *  handoff/README.md → "Design Tokens".
 * ─────────────────────────────────────────────────────────────────────────
 */

import { TextStyle } from 'react-native';

/* ── Font families (custom fonts bundled in assets/fonts) ─────────────── */
export const fontFamily = {
  serif: 'InstrumentSerif-Regular', // display serif — headings, numerals, mantra names, ॐ
  serifItalic: 'InstrumentSerif-Italic',
  regular: 'AlbertSans-Regular', // UI sans 400
  medium: 'AlbertSans-Medium', // 500
  semibold: 'AlbertSans-SemiBold', // 600
  bold: 'AlbertSans-Bold', // 700
} as const;

/* ── Spacing scale (t-shirt sizes → points) ──────────────────────────── */
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 6,
  s: 8,
  md: 10,
  base: 12,
  lg: 14,
  xl: 16,
  '2xl': 18,
  '3xl': 20,
  '4xl': 22,
  '5xl': 24,
  '6xl': 28,
  '7xl': 32,
  '8xl': 40,
  '9xl': 48,
} as const;

/* ── Layout constants (screen-level geometry) ────────────────────────── */
export const layout = {
  screenPadX: 24, // tab screens
  screenPadXWide: 28, // stacked / detail screens
  tabScreenTop: 20, // added on top of the safe-area inset
  stackScreenTop: 24,
  bottomNavHeight: 82,
  sheetPadX: 28,
  sheetTopRadius: 28,
  fieldHeight: 52,
  buttonHeight: 54,
  toggleWidth: 46,
  toggleHeight: 28,
  toggleKnob: 24,
  navIcon: 27,
  radioDot: 22,
} as const;

/* ── Corner radii ────────────────────────────────────────────────────── */
export const radii = {
  xs: 10, // calendar cells, count stepper
  sm: 12, // chips, small selects
  input: 14, // inputs, list rows, info cards
  button: 16, // buttons, stat cards
  card: 18, // standard cards / list groups
  cardLg: 20, // large feature cards
  cardXl: 22, // notification card
  sheet: 28, // bottom sheet top corners
  pill: 99, // pills, toggles, progress tracks
  full: 9999,
} as const;

/* ── Font sizes (points) ─────────────────────────────────────────────── */
export const fontSize = {
  xs: 11, // overline labels (stat card captions)
  sm: 12, // overline / labels
  smd: 12.5, // captions, helper text
  md: 13, // secondary body
  mdl: 13.5, // footnotes, dates
  base: 14, // small body / links
  basel: 14.5, // list row titles
  lg: 15, // body
  lgl: 15.5, // list row body
  xl: 16, // primary body / button text / input text
  xxl: 17, // section serif small
  d2xl: 19, // serif list count
  d3xl: 20, // serif insight number
  d4xl: 22, // serif stat number
  d5xl: 24, // serif card title
  d6xl: 26, // serif dashboard stat / sheet title
  d7xl: 27, // serif mantra name (dashboard)
  d8xl: 28, // serif greeting / sheet heading
  d9xl: 29, // serif mantra name (session)
  d10xl: 30, // ॐ logo glyph
  d11xl: 34, // serif confirmation title
  d12xl: 36, // serif screen title
  d13xl: 44, // serif login logo / milestone medal
  count: 64, // session count
  countLg: 96, // session-complete count
  countXl: 112, // focus-mode count
} as const;

/* ── Letter spacing presets (points, pre-computed from em values) ────── */
export const tracking = {
  label: 0.7, // .06em labels
  overline: 1.2, // .1em overlines
  overlineWide: 1.32, // .12em
  tight: 0.6, // .05em stat captions
} as const;

/* ── Elevation / shadow presets ──────────────────────────────────────── */
export const shadow = {
  card: {
    shadowColor: '#1A1714',
    shadowOpacity: 0.1,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 20 },
    elevation: 6,
  },
  button: {
    shadowColor: '#1A1714',
    shadowOpacity: 0.28,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 24 },
    elevation: 12,
  },
  sheet: {
    shadowColor: '#1A1714',
    shadowOpacity: 0.25,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: -12 },
    elevation: 20,
  },
  pill: {
    shadowColor: '#1A1714',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
} as const;

/* ═══════════════════════════════════════════════════════════════════════
 *  COLOUR PALETTES
 * ═══════════════════════════════════════════════════════════════════════ */

export interface ThemeColors {
  /* surfaces */
  bg: string; // app background
  bgSunken: string; // ivory-darker canvas
  surface: string; // card surface
  surfaceAlt: string; // saffron tint fill (info cards, avatar, mala pill)
  border: string; // 1px card border
  divider: string; // hairline inner divider
  dashedBorder: string; // dashed card border
  progressTrack: string; // empty progress / meter track

  /* text */
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textMuted: string;
  onSurfaceAlt: string; // text on saffron tint (calendar day)

  /* accent */
  accent: string; // saffron
  accentSoft: string; // saffron light
  accentTint: string; // #F3E9DB tint

  /* heatmap ramp (light → dark) */
  heat1: string;
  heat2: string;
  heat3: string;
  heat4: string;

  /* status */
  success: string;
  successBg: string;
  successBorder: string;
  danger: string;
  dangerBg: string;
  dangerBorder: string;

  /* inverse / "feature" dark surface (chant button, active practice, player) */
  feature: string;
  featureText: string;
  featureTextDim: string;
  featureAccent: string;
  featureDashed: string;

  /* primary button */
  primaryBg: string;
  primaryText: string;

  /* controls */
  toggleOn: string;
  toggleOff: string;
  toggleKnob: string;
  radioOff: string;

  /* bottom nav */
  navBg: string;
  navBorder: string;
  navIcon: string;

  /* overlays */
  scrim: string; // dimmed sheet backdrop
  grip: string; // sheet grab handle

  /* fixed dark surfaces (identical in both themes) */
  focusBg: string; // focus mode near-black
  milestoneBg: string; // milestone celebration
}

/* ── LIGHT — the canonical ivory design ──────────────────────────────── */
export const lightColors: ThemeColors = {
  bg: '#F7F4EE',
  bgSunken: '#EFEBE3',
  surface: '#FFFFFF',
  surfaceAlt: '#F3E9DB',
  border: '#E4DED2',
  divider: '#EDE8DC',
  dashedBorder: '#C9BFA9',
  progressTrack: '#E4DED2',

  textPrimary: '#1A1714',
  textSecondary: '#8A8377',
  textTertiary: '#B7AF9F',
  textMuted: '#6E6558',
  onSurfaceAlt: '#5C4632',

  accent: '#C2571B',
  accentSoft: '#C98E5F',
  accentTint: '#F3E9DB',

  heat1: '#F3E9DB',
  heat2: '#E8C9AC',
  heat3: '#DE9A66',
  heat4: '#C2571B',

  success: '#3E7C4F',
  successBg: '#EEF3EC',
  successBorder: '#CBDCC9',
  danger: '#A8433B',
  dangerBg: '#FBF1EC',
  dangerBorder: '#E8C4B2',

  feature: '#1A1714',
  featureText: '#F7F4EE',
  featureTextDim: 'rgba(247,244,238,0.6)',
  featureAccent: '#C98E5F',
  featureDashed: 'rgba(247,244,238,0.28)',

  primaryBg: '#1A1714',
  primaryText: '#F7F4EE',

  toggleOn: '#3E7C4F',
  toggleOff: '#D8D1C2',
  toggleKnob: '#FFFFFF',
  radioOff: '#D8D1C2',

  navBg: 'rgba(247,244,238,0.92)',
  navBorder: 'rgba(26,23,20,0.12)',
  navIcon: '#1A1714',

  scrim: 'rgba(26,23,20,0.32)',
  grip: '#D8D1C2',

  focusBg: '#0F0D0B',
  milestoneBg: '#1A1714',
};

/* ── DARK — a warm, low-glow night palette derived from the same hues ── */
export const darkColors: ThemeColors = {
  bg: '#121017',
  bgSunken: '#0D0B09',
  surface: '#1C1915',
  surfaceAlt: '#2A211A',
  border: '#2F2A23',
  divider: '#26221C',
  dashedBorder: '#453E32',
  progressTrack: '#312B23',

  textPrimary: '#F3EEE5',
  textSecondary: '#9A9285',
  textTertiary: '#6F685C',
  textMuted: '#B4AC9E',
  onSurfaceAlt: '#E8C9AC',

  accent: '#D4692C',
  accentSoft: '#C98E5F',
  accentTint: '#2A211A',

  heat1: '#3A2E22',
  heat2: '#6E4A2A',
  heat3: '#9A5F2E',
  heat4: '#D4692C',

  success: '#5AA06E',
  successBg: '#17231A',
  successBorder: '#2C4632',
  danger: '#D07A70',
  dangerBg: '#2A1A16',
  dangerBorder: '#4A2E28',

  feature: '#221E18',
  featureText: '#F7F4EE',
  featureTextDim: 'rgba(247,244,238,0.6)',
  featureAccent: '#C98E5F',
  featureDashed: 'rgba(247,244,238,0.28)',

  primaryBg: '#F2ECE1',
  primaryText: '#1A1714',

  toggleOn: '#4E9163',
  toggleOff: '#3A342B',
  toggleKnob: '#F7F4EE',
  radioOff: '#3A342B',

  navBg: 'rgba(18,16,23,0.90)',
  navBorder: 'rgba(247,244,238,0.10)',
  navIcon: '#F3EEE5',

  scrim: 'rgba(0,0,0,0.55)',
  grip: '#3A342B',

  focusBg: '#0F0D0B',
  milestoneBg: '#1A1714',
};

/* ═══════════════════════════════════════════════════════════════════════
 *  THEME  (colours + shared tokens + ready-made text presets)
 * ═══════════════════════════════════════════════════════════════════════ */

export type ThemeName = 'light' | 'dark';

export interface Theme {
  name: ThemeName;
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  fontSize: typeof fontSize;
  fontFamily: typeof fontFamily;
  layout: typeof layout;
  shadow: typeof shadow;
  tracking: typeof tracking;
  /** Ready-made text presets that already bake in colour + family + size. */
  text: {
    display: TextStyle; // serif headings
    greeting: TextStyle;
    overline: TextStyle; // uppercase accent overline
    label: TextStyle; // form field labels
    sectionLabel: TextStyle; // uppercase muted section header
    body: TextStyle;
    bodyStrong: TextStyle;
    secondary: TextStyle;
    caption: TextStyle;
    link: TextStyle;
  };
}

export function buildTheme(name: ThemeName): Theme {
  const colors = name === 'dark' ? darkColors : lightColors;
  return {
    name,
    isDark: name === 'dark',
    colors,
    spacing,
    radii,
    fontSize,
    fontFamily,
    layout,
    shadow,
    tracking,
    text: {
      display: {
        fontFamily: fontFamily.serif,
        color: colors.textPrimary,
      },
      greeting: {
        fontFamily: fontFamily.serif,
        fontSize: fontSize.d8xl,
        color: colors.textPrimary,
      },
      overline: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.sm,
        letterSpacing: tracking.overline,
        textTransform: 'uppercase',
        color: colors.accent,
      },
      label: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.sm,
        letterSpacing: tracking.label,
        textTransform: 'uppercase',
        color: colors.textSecondary,
      },
      sectionLabel: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.sm,
        letterSpacing: tracking.overline,
        textTransform: 'uppercase',
        color: colors.textSecondary,
      },
      body: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.lg,
        color: colors.textPrimary,
      },
      bodyStrong: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.lg,
        color: colors.textPrimary,
      },
      secondary: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.mdl,
        color: colors.textSecondary,
      },
      caption: {
        fontFamily: fontFamily.regular,
        fontSize: fontSize.smd,
        color: colors.textSecondary,
      },
      link: {
        fontFamily: fontFamily.semibold,
        fontSize: fontSize.base,
        color: colors.accent,
      },
    },
  };
}

export const themes = {
  light: buildTheme('light'),
  dark: buildTheme('dark'),
};
