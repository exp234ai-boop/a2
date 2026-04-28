import { Theme, ThemeSpacing, ThemeBorderRadius, ThemeTypography, ThemeShadows } from '../types';
import { lightColors, darkColors } from './colors';

const spacing: ThemeSpacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 64,
};

const borderRadius: ThemeBorderRadius = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 24, full: 9999,
};

const typography: ThemeTypography = {
  h1: { fontSize: 32, fontWeight: '800', lineHeight: 40, letterSpacing: -0.5 },
  h2: { fontSize: 28, fontWeight: '700', lineHeight: 36, letterSpacing: -0.3 },
  h3: { fontSize: 24, fontWeight: '700', lineHeight: 32, letterSpacing: -0.2 },
  h4: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  bodySmall: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16, letterSpacing: 0.2 },
  button: { fontSize: 16, fontWeight: '600', lineHeight: 24, letterSpacing: 0.5 },
  label: { fontSize: 14, fontWeight: '500', lineHeight: 20 },
  overline: { fontSize: 10, fontWeight: '700', lineHeight: 14, letterSpacing: 1.5 },
};

const shadows: ThemeShadows = {
  sm: { shadowColor: '#000000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  md: { shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  lg: { shadowColor: '#000000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 6 },
  xl: { shadowColor: '#000000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 10 },
};

export const lightTheme: Theme = { dark: false, colors: lightColors, spacing, borderRadius, typography, shadows };
export const darkTheme: Theme = { dark: true, colors: darkColors, spacing, borderRadius, typography, shadows };
export { lightColors, darkColors };
export type { Theme };
