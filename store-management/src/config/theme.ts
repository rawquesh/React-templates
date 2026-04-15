export type NavItemEntry = { label: string; path: string; icon: string; badge: string | null };
export type DividerEntry = { divider: true };
export type NavItem = NavItemEntry | DividerEntry;

export interface ThemeConfig {
  app: {
    name: string;
    logoText: string;
    description: string;
  };
  store: {
    name: string;
    tagline: string;
    address: string;
    email: string;
    phone: string;
    currency: string;
    currencySymbol: string;
    timezone: string;
  };
  colors: {
    primary: { DEFAULT: string; hover: string; soft: string; text: string; border: string };
    surface: string;
    background: string;
    border: string;
    borderHover: string;
    text: { primary: string; secondary: string; muted: string; inverse: string };
    success: { DEFAULT: string; soft: string; text: string };
    warning: { DEFAULT: string; soft: string; text: string };
    danger: { DEFAULT: string; soft: string; text: string };
    info: { DEFAULT: string; soft: string; text: string };
    neutral: Record<string, string>;
    sidebar: { bg: string; bgHover: string; bgActive: string; text: string; textActive: string; border: string };
  };
  layout: {
    sidebarWidth: string;
    sidebarCollapsedWidth: string;
    headerHeight: string;
    borderRadius: Record<string, string>;
  };
  sidebar: {
    navItems: NavItem[];
  };
}

export const themeConfig: ThemeConfig = {
  app: {
    name: 'StoreFlow',
    logoText: 'SF',
    description: 'Orders & Inventory Panel',
  },
  store: {
    name: 'Apex Goods Co.',
    tagline: 'Premium lifestyle essentials',
    address: '2847 Harbor Boulevard, Suite 400, San Francisco, CA 94102',
    email: 'ops@apexgoods.co',
    phone: '+1 (415) 555-0193',
    currency: 'USD',
    currencySymbol: '$',
    timezone: 'America/Los_Angeles',
  },
  colors: {
    primary: {
      DEFAULT: '#2563eb',
      hover: '#1d4ed8',
      soft: '#eff6ff',
      text: '#ffffff',
      border: '#bfdbfe',
    },
    surface: '#ffffff',
    background: '#f8fafc',
    border: '#e2e8f0',
    borderHover: '#cbd5e1',
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      muted: '#94a3b8',
      inverse: '#ffffff',
    },
    success: {
      DEFAULT: '#16a34a',
      soft: '#f0fdf4',
      text: '#15803d',
    },
    warning: {
      DEFAULT: '#d97706',
      soft: '#fffbeb',
      text: '#b45309',
    },
    danger: {
      DEFAULT: '#dc2626',
      soft: '#fef2f2',
      text: '#b91c1c',
    },
    info: {
      DEFAULT: '#0891b2',
      soft: '#ecfeff',
      text: '#0e7490',
    },
    neutral: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    sidebar: {
      bg: '#0f172a',
      bgHover: '#1e293b',
      bgActive: '#1d4ed8',
      text: '#94a3b8',
      textActive: '#ffffff',
      border: '#1e293b',
    },
  },
  layout: {
    sidebarWidth: '256px',
    sidebarCollapsedWidth: '72px',
    headerHeight: '64px',
    borderRadius: {
      sm: '6px',
      DEFAULT: '8px',
      lg: '12px',
      xl: '16px',
      full: '9999px',
    },
  },
  sidebar: {
    navItems: [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard', badge: null },
      { label: 'Orders', path: '/orders', icon: 'ShoppingCart', badge: '12' },
      { label: 'Products', path: '/products', icon: 'Package', badge: null },
      { label: 'Inventory', path: '/inventory', icon: 'Boxes', badge: '3' },
      { label: 'Customers', path: '/customers', icon: 'Users', badge: null },
      { label: 'Promotions', path: '/promotions', icon: 'Tag', badge: null },
      { label: 'Reports', path: '/reports', icon: 'BarChart3', badge: null },
      { divider: true },
      { label: 'Settings', path: '/settings', icon: 'Settings', badge: null },
    ],
  },
};
