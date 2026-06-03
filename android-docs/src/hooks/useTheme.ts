import { useContext, createContext } from 'react';

export interface ThemeContextType {
  isDark: boolean;
  toggleDarkMode: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleDarkMode: () => {},
});

export const useTheme = () => useContext(ThemeContext);
