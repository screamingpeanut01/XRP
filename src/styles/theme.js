// MOMENTUM 앱 테마 - 초록색 키 컬러

export const colors = {
  // Primary - 초록색 계열
  primary: '#2d8659',
  primaryLight: '#3fa872',
  primaryDark: '#1f5d3d',
  primaryGlow: 'rgba(45, 134, 89, 0.3)',
  
  // Secondary
  secondary: '#4caf50',
  secondaryLight: '#80e27e',
  secondaryDark: '#087f23',
  
  // Background
  background: '#0f1f0f',
  backgroundLight: '#1a2f1a',
  backgroundCard: '#1e3a1e',
  
  // Text
  text: '#e8f5e9',
  textSecondary: '#a5d6a7',
  textMuted: '#66bb6a',
  
  // Accent
  accent: '#76ff03',
  accentDark: '#64dd17',
  
  // Status
  success: '#4caf50',
  warning: '#ffb300',
  error: '#ef5350',
  info: '#29b6f6',
  
  // Neutral
  white: '#ffffff',
  black: '#000000',
  gray: '#9e9e9e',
  lightGray: '#e0e0e0',
  darkGray: '#424242',
  
  // Zen Garden
  zenGreen: '#8bc34a',
  zenStone: '#78909c',
  zenWater: '#4dd0e1',
  zenSand: '#bcaaa4',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.text,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  body: {
    fontSize: 16,
    color: colors.text,
  },
  bodySecondary: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 12,
    color: colors.textMuted,
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
  },
};

export const shadows = {
  small: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 4,
  },
  large: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 8,
  },
  glow: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 5,
  },
};

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
};

