import { createContext, useContext, useState, type ReactNode } from 'react';

export type ThemeId = 'sidebar-dark' | 'sidebar-light' | 'dark';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'sidebar-dark',
    name: 'Sidebar Dark',
    description: 'Dark sidebar with light pages',
  },
  {
    id: 'sidebar-light',
    name: 'Sidebar Light',
    description: 'Light sidebar with light pages',
  },
  {
    id: 'dark',
    name: 'Dark Mode',
    description: 'Dark sidebar with dark pages',
  },
];

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>('sidebar-dark');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
