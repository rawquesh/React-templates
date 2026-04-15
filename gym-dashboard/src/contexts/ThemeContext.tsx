import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Theme = 'sidebar-light' | 'sidebar-dark' | 'dark';

export const THEMES: { id: Theme; name: string; description: string }[] = [
  { id: 'sidebar-light', name: 'Sidebar Light', description: 'Light sidebar and pages' },
  { id: 'sidebar-dark', name: 'Sidebar Dark', description: 'Dark sidebar, light pages' },
  { id: 'dark', name: 'Dark Mode', description: 'Dark sidebar and pages' },
];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: typeof THEMES;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children, defaultTheme = 'sidebar-dark' }: { children: ReactNode; defaultTheme?: Theme }) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
