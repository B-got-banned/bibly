import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { palettes } from './colors';
import { getItem, setItem } from '../services/storage';

const ThemeContext = createContext(null);
const KEY = 'bibly:themeMode';

export function ThemeProvider({ children }) {
  const system = useColorScheme();
  const [mode, setMode] = useState(system === 'light' ? 'light' : 'dark');

  useEffect(() => {
    getItem(KEY).then((saved) => saved && setMode(saved));
  }, []);

  const toggleTheme = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    setItem(KEY, next);
  };

  return (
    <ThemeContext.Provider value={{ mode, isDark: mode === 'dark', colors: palettes[mode], toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Usage in any screen:  const { colors, isDark, toggleTheme } = useTheme();
export const useTheme = () => useContext(ThemeContext);
