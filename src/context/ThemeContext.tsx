
import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme, AppMode } from '../types';
import { lightTheme, darkTheme } from '../theme';

interface ThemeContextType {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: () => void;
  setDarkMode: (dark: boolean) => void;
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  toggleAppMode: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  isDarkMode: false,
  toggleTheme: () => {},
  setDarkMode: () => {},
  appMode: 'travel',
  setAppMode: () => {},
  toggleAppMode: () => {},
});

const THEME_KEY = '@travelbank_theme';
const MODE_KEY = '@travelbank_mode';

export const ThemeProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemScheme === 'dark');
  const [appMode, setAppModeState] = useState<AppMode>('travel');

  useEffect(() => {
    (async () => {
      try {
        const [savedTheme, savedMode] = await Promise.all([
          AsyncStorage.getItem(THEME_KEY),
          AsyncStorage.getItem(MODE_KEY),
        ]);
        if (savedTheme) setIsDarkMode(savedTheme === 'dark');
        if (savedMode) setAppModeState(savedMode as AppMode);
      } catch (e) { console.log('Error loading prefs:', e); }
    })();
  }, []);

  const toggleTheme = useCallback(async () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    await AsyncStorage.setItem(THEME_KEY, next ? 'dark' : 'light').catch(() => {});
  }, [isDarkMode]);

  const setDarkMode = useCallback(async (dark: boolean) => {
    setIsDarkMode(dark);
    await AsyncStorage.setItem(THEME_KEY, dark ? 'dark' : 'light').catch(() => {});
  }, []);

  const setAppMode = useCallback(async (mode: AppMode) => {
    setAppModeState(mode);
    await AsyncStorage.setItem(MODE_KEY, mode).catch(() => {});
  }, []);

  const toggleAppMode = useCallback(() => {
    const next = appMode === 'travel' ? 'banking' : 'travel';
    setAppMode(next);
  }, [appMode, setAppMode]);

  return (
    <ThemeContext.Provider value={{ theme: isDarkMode ? darkTheme : lightTheme, isDarkMode, toggleTheme, setDarkMode, appMode, setAppMode, toggleAppMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
export default ThemeContext;
