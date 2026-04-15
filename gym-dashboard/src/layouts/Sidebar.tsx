import { NavLink, useLocation, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Clock, CreditCard, UserCog, CalendarDays,
  BarChart3, Building2, Megaphone, Settings, ChevronLeft, ChevronRight,
  LogOut, HelpCircle, Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';

const sidebarNav = [
  {
    group: 'Overview',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
      { label: 'Members', icon: Users, path: '/members', badge: '1,247' },
      { label: 'Attendance', icon: Clock, path: '/attendance', badge: '312' },
    ],
  },
  {
    group: 'Management',
    items: [
      { label: 'Membership Plans', icon: CreditCard, path: '/plans' },
      { label: 'Trainers', icon: UserCog, path: '/trainers' },
      { label: 'Classes & Schedule', icon: CalendarDays, path: '/classes' },
      { label: 'Payments', icon: BarChart3, path: '/payments' },
    ],
  },
  {
    group: 'Business',
    items: [
      { label: 'Reports', icon: Activity, path: '/reports' },
      { label: 'Branches', icon: Building2, path: '/branches' },
      { label: 'Announcements', icon: Megaphone, path: '/announcements' },
    ],
  },
  {
    group: 'System',
    items: [
      { label: 'Settings', icon: Settings, path: '/settings' },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const LogoMark = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="url(#logoGrad)" />
    <path d="M8 16C8 16 12 10 16 10C20 10 24 16 24 16C24 16 20 22 16 22C12 22 8 16 8 16Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M10 14H22M10 18H22" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="16" r="2.5" fill="white" />
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3b82f6" />
        <stop offset="1" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
  </svg>
);

const Sidebar = ({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ backgroundColor: 'var(--bg-overlay)' }}
            onClick={onMobileClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 256 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          'fixed left-0 top-0 h-full z-50 flex flex-col',
          'transition-all duration-200',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        style={{
          backgroundColor: 'var(--sidebar-bg)',
          borderRight: '1px solid var(--sidebar-border)',
        }}
      >
        {/* Logo area */}
        <div
          className={cn(
            'flex items-center h-16 px-4',
            collapsed ? 'justify-center' : 'gap-3'
          )}
          style={{ borderBottom: '1px solid var(--sidebar-border)' }}
        >
          <LogoMark />
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <span className="font-bold text-base" style={{ color: 'var(--sidebar-text)' }}>FitCore</span>
                <span className="text-xs block -mt-0.5" style={{ color: 'var(--sidebar-text-muted)' }}>Admin</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-2 space-y-5">
          {sidebarNav.map((group) => (
            <div key={group.group}>
              {!collapsed && (
                <p
                  className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--sidebar-group-text)' }}
                >
                  {group.group}
                </p>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(item.path);
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onMobileClose}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group',
                      )}
                      style={{
                        backgroundColor: active ? 'var(--sidebar-active-bg)' : 'transparent',
                        color: active ? 'var(--sidebar-active-text)' : 'var(--sidebar-text-secondary)',
                      }}
                    >
                      {active && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary-600 rounded-r-full"
                          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                        />
                      )}
                      <Icon className={cn('h-[18px] w-[18px] flex-shrink-0', active ? 'text-primary-600' : '')}
                        style={{ color: active ? undefined : 'var(--sidebar-text-muted)' }}
                      />
                      <AnimatePresence mode="wait">
                        {!collapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.15 }}
                            className="overflow-hidden whitespace-nowrap"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {!collapsed && item.badge && (
                        <span
                          className="ml-auto text-xs px-1.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--sidebar-badge-bg)',
                            color: 'var(--sidebar-badge-text)',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                      {collapsed && (
                        <div
                          className="absolute left-full ml-2 px-2 py-1 text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity"
                          style={{
                            backgroundColor: 'var(--sidebar-tooltip-bg)',
                            color: 'var(--sidebar-tooltip-text)',
                          }}
                        >
                          {item.label}
                          {item.badge && <span className="ml-1" style={{ color: 'var(--sidebar-text-muted)' }}>{item.badge}</span>}
                        </div>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-2 space-y-1" style={{ borderTop: '1px solid var(--sidebar-border)' }}>
          <NavLink
            to="/help"
            onClick={onMobileClose}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{ color: 'var(--sidebar-text-secondary)' }}
          >
            <HelpCircle className="h-[18px] w-[18px] flex-shrink-0" />
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Help & Support
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>

          {/* Collapse toggle */}
          <button
            onClick={onToggle}
            className="hidden lg:flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{ color: 'var(--sidebar-text-secondary)' }}
          >
            {collapsed ? <ChevronRight className="h-[18px] w-[18px] flex-shrink-0" /> : <ChevronLeft className="h-[18px] w-[18px] flex-shrink-0" />}
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Collapse
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* User profile */}
          <div
            className={cn(
              'flex items-center gap-3 p-3 rounded-xl mt-2',
              collapsed ? 'justify-center' : ''
            )}
            style={{ backgroundColor: 'var(--sidebar-profile-bg)' }}
          >
            <Avatar name="Admin User" size="sm" status="online" />
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate" style={{ color: 'var(--sidebar-text)' }}>Alex Morgan</p>
                <p className="text-xs truncate" style={{ color: 'var(--sidebar-text-muted)' }}>Super Admin</p>
              </div>
            )}
            {!collapsed && (
              <button
                className="p-1 rounded-md transition-colors"
                style={{ color: 'var(--sidebar-text-muted)' }}
                onClick={() => { logout(); navigate('/login'); }}
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export { Sidebar };
