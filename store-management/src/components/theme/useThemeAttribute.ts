import { useEffect } from 'react';
import { useTheme } from './ThemeContext';

export function useThemeAttribute() {
  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
}
