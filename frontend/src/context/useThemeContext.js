import { useContext, createContext } from 'react';

export const ThemeContext = createContext(null);

export default function useThemeContext() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider.');
  }

  return context;
}
