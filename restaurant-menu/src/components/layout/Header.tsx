import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Bell, Plus, Menu, LogOut, User, Settings,
} from 'lucide-react';
import { cn } from '../../lib/cn';
import { APP_CONFIG } from '../../config/appConfig';
import { Avatar } from '../ui/Avatar';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/Dropdown';
import { Button } from '../ui/Button';
import type { ThemeName } from '../../theme/themes';

interface HeaderProps {
  theme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
  onMobileMenuToggle: () => void;
}

const routeTitles: Record<string, { title: string; subtitle?: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview & Analytics' },
  '/menu': { title: 'Menu', subtitle: 'Manage your menu items' },
  '/categories': { title: 'Categories', subtitle: 'Organize your menu' },
  '/orders': { title: 'Orders', subtitle: 'Table orders & transactions' },
  '/tables': { title: 'Tables', subtitle: 'Floor & table management' },
  '/kitchen': { title: 'Kitchen', subtitle: 'Kitchen display system' },
  '/staff': { title: 'Staff', subtitle: 'Team management' },
  '/promotions': { title: 'Promotions', subtitle: 'Coupons & deals' },
  '/payments': { title: 'Payments', subtitle: 'Transactions & settlements' },
  '/reports': { title: 'Reports', subtitle: 'Analytics & insights' },
  '/branches': { title: 'Branches', subtitle: 'Multi-location management' },
  '/announcements': { title: 'Announcements', subtitle: 'Notices & updates' },
  '/settings': { title: 'Settings', subtitle: 'App configuration' },
};

export function Header({ theme, onThemeChange, onMobileMenuToggle }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const pageInfo = routeTitles[location.pathname] || { title: APP_CONFIG.name, subtitle: '' };

  const notifications = [
    { id: 1, title: 'New order received', message: 'Table A1 — $87.50 via QR Scan', time: '2 min ago', unread: true },
    { id: 2, title: 'Kitchen alert', message: 'KT-1197 ready for pickup', time: '5 min ago', unread: true },
    { id: 3, title: 'Payment confirmed', message: 'Order #ORD-4518 paid — Card ****4582', time: '15 min ago', unread: false },
    { id: 4, title: 'Table B2 cleared', message: 'Cleaning status updated', time: '32 min ago', unread: false },
    { id: 5, title: 'Low stock alert', message: 'Truffle oil running low (2 remaining)', time: '1h ago', unread: false },
  ];
  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <header
      className="h-16 flex items-center justify-between px-4 lg:px-6 flex-shrink-0 relative z-30"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>{pageInfo.title}</h1>
          {pageInfo.subtitle && (
            <p className="text-xs hidden sm:block" style={{ color: 'var(--color-text-muted)' }}>{pageInfo.subtitle}</p>
          )}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden md:flex items-center relative">
          <Search size={14} className="absolute left-3" style={{ color: 'var(--color-text-muted)' }} />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-8 pl-8 pr-3 w-48 rounded-xl text-sm border transition-all outline-none"
            style={{
              backgroundColor: 'var(--color-bg-glass)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-primary)',
              backdropFilter: 'blur(12px)',
            }}
          />
        </div>

        {/* Quick Add */}
        <Button
          size="sm"
          variant="secondary"
          className="hidden sm:flex"
          leftIcon={<Plus size={14} />}
        >
          Quick Add
        </Button>

        {/* Theme Switcher */}
        <ThemeSwitcher currentTheme={theme} onThemeChange={onThemeChange} />

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-danger)' }}
              >
                {unreadCount}
              </span>
            )}
          </button>
          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-80 rounded-xl shadow-xl z-50 overflow-hidden"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    className="flex items-center justify-between p-4"
                    style={{ borderBottom: '1px solid var(--color-border)' }}
                  >
                    <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Notifications</h3>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-xs cursor-pointer"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="flex gap-3 px-4 py-3 transition-colors cursor-pointer"
                        style={{
                          borderBottom: '1px solid var(--color-border-subtle)',
                          backgroundColor: notif.unread ? 'var(--color-primary-soft)' : 'transparent',
                        }}
                      >
                        <div
                          className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: notif.unread ? 'var(--color-primary)' : 'var(--color-border)' }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{notif.title}</p>
                          <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{notif.message}</p>
                          <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3" style={{ borderTop: '1px solid var(--color-border)' }}>
                    <button className="w-full text-center text-xs cursor-pointer" style={{ color: 'var(--color-primary)' }}>
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <DropdownMenu open={showProfile} onOpenChange={setShowProfile}>
          <DropdownMenuTrigger asChild>
            <button
              className="flex items-center gap-2 p-1 rounded-xl transition-colors cursor-pointer"
              style={{ backgroundColor: 'transparent' }}
            >
              <Avatar fallback="MC" size="sm" status="online" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <div className="px-3 py-2.5" style={{ borderBottom: '1px solid var(--color-border)' }}>
              <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>Maria Chen</p>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>maria.chen@servatable.com</p>
            </div>
            <DropdownMenuItem icon={<User size={14} />} onClick={() => { setShowProfile(false); navigate('/settings'); }}>
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem icon={<Settings size={14} />} onClick={() => { setShowProfile(false); navigate('/settings'); }}>
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem icon={<LogOut size={14} />} destructive onClick={handleLogout}>
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
