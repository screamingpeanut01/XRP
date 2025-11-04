import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6B4FA0', // 보라색 - 명상/마음챙김 테마
    secondary: '#8BC6EC', // 하늘색 - 평온함
    tertiary: '#B8E6D5', // 민트색 - 회복/성장
    accent: '#FFB6C1', // 핑크 - 따뜻함
    background: '#F5F5F5',
    surface: '#FFFFFF',
    error: '#B00020',
  },
};

export const colors = {
  primary: '#6B4FA0',
  secondary: '#8BC6EC',
  tertiary: '#B8E6D5',
  accent: '#FFB6C1',
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  gray: '#9E9E9E',
  darkGray: '#424242',
  black: '#000000',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
};

