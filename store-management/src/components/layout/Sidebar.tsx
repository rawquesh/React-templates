import { NavLink } from 'react-router';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Tag,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { themeConfig, type NavItem } from '../../config/theme';

const isDivider = (item: NavItem): item is { divider: true } =>
  'divider' in item && item.divider === true;

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Tag,
  BarChart3,
  Settings,
};


export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { sidebar } = themeConfig;

  return (
    <aside
      className={`fixed left-0 top-0 h-screen flex flex-col bg-[var(--color-sidebar-bg)] border-r border-[var(--color-sidebar-border)] transition-all duration-300 z-40 ${
        collapsed ? 'w-[72px]' : 'w-[256px]'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-[var(--color-sidebar-border)] flex-shrink-0">
        <div className="w-9 h-9 rounded-[var(--radius-lg)] bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {themeConfig.app.logoText}
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <span className="text-white font-semibold text-sm block truncate">{themeConfig.app.name}</span>
            <span className="text-[var(--color-sidebar-text)] text-xs block truncate">{themeConfig.app.description}</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {sidebar.navItems.map((item, i) =>
          isDivider(item) ? (
            <div key={`div-${i}`} className="h-px bg-[var(--color-sidebar-border)] my-3 mx-1" />
          ) : (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius)] text-sm font-medium transition-all duration-150 group ${
                  isActive
                    ? 'bg-[var(--color-sidebar-active)] text-[var(--color-sidebar-text-active)]'
                    : 'text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] hover:text-white'
                } ${collapsed ? 'justify-center' : ''}`
              }
            >
              {({ isActive }) => {
                const Icon = iconMap[item.icon] || Package;
                return (
                  <>
                    <Icon
                      className={`w-5 h-5 flex-shrink-0 transition-colors ${
                        isActive ? 'text-[var(--color-sidebar-text-active)]' : 'text-[var(--color-sidebar-text)] group-hover:text-white'
                      }`}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.badge && (
                          <span className="flex-shrink-0 min-w-[20px] h-5 px-1.5 rounded-full bg-[var(--color-danger)] text-white text-[10px] font-bold flex items-center justify-center">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.badge && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-danger)] rounded-full" />
                    )}
                  </>
                );
              }}
            </NavLink>
          )
        )}
      </nav>

      {/* Collapse toggle */}
      <div className="px-2 py-3 border-t border-[var(--color-sidebar-border)] flex-shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-[var(--radius)] text-[var(--color-sidebar-text)] hover:bg-[var(--color-sidebar-hover)] hover:text-white transition-all duration-150 cursor-pointer text-sm ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {!collapsed && <span className="font-medium">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
