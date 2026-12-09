import type { StyleSheet } from 'react-native';

// Design tokens. Layout and glass styling come from "Horizen App v2";
// the palette is the "More than movement" brand: terracotta, sand and ink.

export const brand = {
  terracotta: '#AA7155',
  terracottaDeep: '#7E4A33',
  sand: '#C6AD9D',
  sandLight: '#E7D8CD',
  ink: '#17120F',
} as const;

const lightColors = {
  ink: brand.ink,
  inkSoft: 'rgba(23,18,15,0.9)',
  inkGlass: 'rgba(23,17,14,0.88)',
  cream: '#FBF3EE',
  // "pink" tokens are the brand's sand accent (names kept so screens don't change)
  pink: brand.sand,
  pinkSoft: 'rgba(198,173,157,0.5)',
  pinkTile: 'rgba(170,113,85,0.16)',
  pinkButton: 'rgba(231,216,205,0.95)',
  rose: brand.terracotta,
  roseDeep: brand.terracottaDeep,
  alert: '#A3361F',
  alertBorder: '#C8735A',
  expired: '#C8735A',

  // Secondary text. Dark enough to read on the terracotta pattern and on glass cards.
  muted: '#4A3226',
  mutedDeep: '#3E2A20',
  faint: '#6E5244',
  label: '#5E4436',
  inactive: '#6A4F41',
  chipText: '#3E2A20',
  chevron: '#6E5244',

  onDarkMuted: '#D9C7BB',
  onDarkFaint: '#B39C8E',
  onDarkLabel: '#BFA898',

  glass: 'rgba(251,243,238,0.55)',
  glassStrong: 'rgba(251,243,238,0.68)',
  glassInput: 'rgba(251,243,238,0.72)',
  glassBorder: 'rgba(251,243,238,0.7)',
  glassBorderStrong: 'rgba(251,243,238,0.8)',
  hairline: 'rgba(80,45,30,0.18)',

  bgTop: brand.terracotta,
  bgMid: brand.terracotta,
  bgBottom: brand.terracotta,
};

export type Palette = { [K in keyof typeof lightColors]: string };
export type ColorScheme = 'light' | 'dark';

/**
 * Dark mode: the same token names, so every screen switches without changes.
 * Roles flip: "ink" (text) becomes light and "cream" becomes dark, so emphasised
 * "dark" cards turn into light cards on the dark canvas.
 */
const darkColors: Palette = {
  ink: '#F3E9E2',
  inkSoft: 'rgba(243,233,226,0.9)',
  inkGlass: 'rgba(243,233,226,0.92)',
  cream: '#1C1512',
  pink: '#8A5238',
  pinkSoft: 'rgba(170,113,85,0.45)',
  pinkTile: 'rgba(198,173,157,0.14)',
  pinkButton: 'rgba(60,45,38,0.95)',
  rose: '#C98463',
  roseDeep: '#E0A98D',
  alert: '#E8826A',
  alertBorder: '#C8735A',
  expired: '#E08F72',

  muted: '#CDB9AC',
  mutedDeep: '#DCCABD',
  faint: '#A8917F',
  label: '#BBA392',
  inactive: '#9C8576',
  chipText: '#E2D2C6',
  chevron: '#A8917F',

  onDarkMuted: '#4A3226',
  onDarkFaint: '#6E5244',
  onDarkLabel: '#5E4436',

  glass: 'rgba(52,40,34,0.62)',
  glassStrong: 'rgba(40,31,26,0.72)',
  glassInput: 'rgba(58,45,38,0.8)',
  glassBorder: 'rgba(255,240,230,0.1)',
  glassBorderStrong: 'rgba(255,240,230,0.16)',
  hairline: 'rgba(255,240,230,0.12)',

  bgTop: '#140F0D',
  bgMid: '#140F0D',
  bgBottom: '#140F0D',
};

/**
 * The current palette. Read it during render (not at module load) so the
 * screens pick up a theme change: the root layout re-renders everything after
 * applyScheme().
 */
export const colors: Palette = { ...lightColors };

/** The light palette, fixed. For screens that are always dark (photo headers), whatever the theme. */
export const brandColors: Readonly<Palette> = lightColors;

let currentScheme: ColorScheme = 'light';

export function applyScheme(scheme: ColorScheme) {
  if (scheme === currentScheme) return;
  currentScheme = scheme;
  Object.assign(colors, scheme === 'dark' ? darkColors : lightColors);
}

export function isDark() {
  return currentScheme === 'dark';
}

/** Colours that differ by scheme but have no token of their own (dividers, light edges). */
export const edge = {
  get divider() {
    return isDark() ? 'rgba(255,240,230,0.08)' : 'rgba(255,255,255,0.5)';
  },
  get highlight() {
    return isDark() ? 'rgba(255,240,230,0.14)' : 'rgba(255,255,255,0.75)';
  },
  /** Light translucent fill for chips and small tiles. */
  get soft() {
    return isDark() ? 'rgba(255,240,230,0.07)' : 'rgba(255,255,255,0.5)';
  },
};

/**
 * StyleSheet.create() fixes colours when the file loads. Wrap a style factory in
 * themedStyles() instead: each style is rebuilt from the current palette when read.
 */
type Styles = Parameters<typeof StyleSheet.create>[0];

export function themedStyles<T extends Styles>(factory: () => T & Styles): Readonly<T> {
  return new Proxy({} as T, { get: (_, key) => factory()[key as keyof T] });
}

export const radius = {
  sm: 14,
  md: 16,
  lg: 20,
  card: 24,
  panel: 26,
  pill: 100,
} as const;

// Page padding used by all tab screens.
export const space = {
  page: 24,
  pageTop: 14, // extra top offset below the safe area (design: 58px incl. 44px status bar)
  tabBarClearance: 128,
} as const;

export const fonts = {
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extrabold: 'Manrope_800ExtraBold',
} as const;

export type FontWeight = keyof typeof fonts;

// CSS box-shadow strings (React Native's legacy shadow*/elevation props are not used).
export const shadow = {
  card: { boxShadow: '0 12px 16px rgba(58,30,18,0.07)' },
  soft: { boxShadow: '0 8px 12px rgba(58,30,18,0.05)' },
  dark: { boxShadow: '0 14px 18px rgba(23,18,15,0.2)' },
  tabBar: { boxShadow: '0 16px 20px rgba(58,30,18,0.16)' },
} as const;
