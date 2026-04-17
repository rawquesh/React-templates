export type ThemeName = 'theme1' | 'theme2' | 'theme3';

export interface ThemeConfig {
  name: ThemeName;
  label: string;
  description: string;
  icon: string;
  preview: {
    sidebar: string;
    page: string;
  };
}

export const themes: Record<ThemeName, ThemeConfig> = {
  theme1: {
    name: 'theme1',
    label: 'Classic Light',
    description: 'Light sidebar with soft tinted panels',
    icon: 'Sun',
    preview: { sidebar: '#f5f5f5', page: '#fafafa' },
  },
  theme2: {
    name: 'theme2',
    label: 'Executive',
    description: 'Dark sidebar with white content area',
    icon: 'Moon',
    preview: { sidebar: '#1a1f3c', page: '#fafafa' },
  },
  theme3: {
    name: 'theme3',
    label: 'Night Mode',
    description: 'Fully dark immersive experience',
    icon: 'Star',
    preview: { sidebar: '#0d0f1a', page: '#0d0f1a' },
  },
};

export const THEME_ORDER: ThemeName[] = ['theme1', 'theme2', 'theme3'];
