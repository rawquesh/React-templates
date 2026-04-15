import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Bell, Search, Menu, X, Settings, LogOut, User, HelpCircle } from 'lucide-react';
import { SearchInput } from '../ui/Input';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { themeConfig } from '../../config/theme';
import { recentActivity } from '../../data/analytics';
import { ThemeToggle } from '../theme/ThemeToggle';

interface HeaderProps {
  onMobileMenuToggle: () => void;
  mobileMenuOpen: boolean;
}

const notifications = recentActivity.slice(0, 5).map((a) => ({
  ...a,
  read: false,
}));

export function Header({ onMobileMenuToggle, mobileMenuOpen }: HeaderProps) {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-[256px] h-16 bg-[var(--color-surface)] border-b border-[var(--color-border)] z-30 flex items-center justify-between px-4 lg:px-6">
      {/* Mobile menu toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-[var(--radius)] text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="hidden lg:block">
          <SearchInput
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search orders, products, customers..."
            className="min-w-[320px]"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1">
        {/* Mobile search */}
        <button className="lg:hidden p-2 rounded-[var(--radius)] text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer">
          <Search className="w-5 h-5" />
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={() => { setShowTheme(!showTheme); setShowNotifications(false); setShowProfile(false); }}
          className="relative p-2 rounded-[var(--radius)] text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer"
          aria-label="Theme"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2"/>
            <path d="M12 20v2"/>
            <path d="m4.93 4.93 1.41 1.41"/>
            <path d="m17.66 17.66 1.41 1.41"/>
            <path d="M2 12h2"/>
            <path d="M20 12h2"/>
            <path d="m6.34 17.66-1.41 1.41"/>
            <path d="m19.07 4.93-1.41 1.41"/>
          </svg>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); setShowTheme(false); }}
            className="relative p-2 rounded-[var(--radius)] text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[var(--color-danger)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 bg-[var(--color-surface)] rounded-[var(--radius-lg)] shadow-lg border border-[var(--color-border)] z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-[var(--color-border)] flex items-center justify-between">
                  <span className="font-semibold text-sm text-[var(--color-text)]">Notifications</span>
                  <span className="text-xs text-[var(--color-primary)] font-medium cursor-pointer hover:underline">
                    Mark all read
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-neutral-50)] transition-colors ${
                        !notif.read ? 'bg-[var(--color-primary)]/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {!notif.read && <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] mt-1.5 flex-shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[var(--color-text)] leading-snug">{notif.message}</p>
                          <p className="text-xs text-[var(--color-text-muted)] mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-[var(--color-border)] bg-[var(--color-neutral-50)]">
                  <button className="text-xs font-medium text-[var(--color-primary)] hover:underline w-full text-center cursor-pointer">
                    View all notifications
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        <ThemeToggle open={showTheme} onOpenChange={setShowTheme} />

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="flex items-center gap-2 p-1.5 rounded-[var(--radius)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer"
          >
            <Avatar name={themeConfig.store.name} size="sm" />
            <span className="hidden md:block text-sm font-medium text-[var(--color-text)]">
              {themeConfig.store.name}
            </span>
          </button>

          {showProfile && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
              <div className="absolute right-0 top-full mt-2 w-56 bg-[var(--color-surface)] rounded-[var(--radius-lg)] shadow-lg border border-[var(--color-border)] z-50 overflow-hidden py-1">
                <div className="px-4 py-3 border-b border-[var(--color-border)]">
                  <p className="text-sm font-semibold text-[var(--color-text)]">{themeConfig.store.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{themeConfig.store.email}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => { setShowProfile(false); navigate('/settings'); }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-50)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => { setShowProfile(false); navigate('/settings'); }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-50)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
                  >
                    <Settings className="w-4 h-4" />
                    Account Settings
                  </button>
                  <button
                    onClick={() => { setShowProfile(false); window.open('mailto:' + themeConfig.store.email, '_blank'); }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-50)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" />
                    Help & Support
                  </button>
                </div>
                <div className="border-t border-[var(--color-border)] py-1">
                  <button
                    onClick={() => { setShowProfile(false); navigate('/'); }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
