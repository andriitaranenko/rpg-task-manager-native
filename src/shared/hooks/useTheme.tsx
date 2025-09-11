import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { COLORS } from '../styles/consts';

const themes = {
  light: {
    backgroundColor: COLORS.backgroundLight,
    textColor: COLORS.textLight,
    borderColor: COLORS.borderLight,
    placeholderTextColor: COLORS.placeholderTextLight,
    cardBg: COLORS.cardBgLight,
    shadowColor: COLORS.shadowLight,
  },
  dark: {
    backgroundColor: COLORS.backgroundDark,
    textColor: COLORS.textDark,
    borderColor: COLORS.borderDark,
    placeholderTextColor: COLORS.placeholderTextDark,
    cardBg: COLORS.cardBgDark,
    shadowColor: COLORS.shadowDark,
  },
};

export const ThemeContext = createContext(themes.light);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isDarkMode = useColorScheme() !== 'dark';
  const theme = isDarkMode ? themes.dark : themes.light;
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
