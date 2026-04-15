import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Bell, Plus, ChevronDown, Settings, User, LogOut,
  Calendar, X, Users, UserCog, CreditCard, CalendarDays, Palette
} from 'lucide-react';
import { Avatar, useToast } from '@/components/ui';
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel
} from '@/components/ui/DropdownMenu';
import { ThemeToggleDialog } from '@/components/ThemeToggleDialog';

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Overview & Analytics' },
  '/members': { title: 'Members', subtitle: 'Manage member records' },
  '/attendance': { title: 'Attendance', subtitle: 'Check-ins & activity' },
  '/plans': { title: 'Membership Plans', subtitle: 'Plan configuration' },
  '/trainers': { title: 'Trainers', subtitle: 'Trainer management' },
  '/classes': { title: 'Classes & Schedule', subtitle: 'Class scheduling' },
  '/payments': { title: 'Payments', subtitle: 'Revenue & transactions' },
  '/reports': { title: 'Reports', subtitle: 'Analytics & insights' },
  '/branches': { title: 'Branches', subtitle: 'Location management' },
  '/announcements': { title: 'Announcements', subtitle: 'Internal communication' },
  '/help': { title: 'Help & Support', subtitle: 'Guides, tutorials & contact' },
  '/settings': { title: 'Settings', subtitle: 'Configuration' },
};

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

const Header = ({ onMobileMenuToggle }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { logout } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeDialogOpen, setThemeDialogOpen] = useState(false);

  const meta = pageMeta[location.pathname] || { title: 'Page', subtitle: '' };

  const notifications = [
    { id: 1, title: 'New member signup', desc: 'Leo Jackson joined at Marina', time: '7m ago', unread: true },
    { id: 2, title: 'Payment received', desc: '$199 from Nathan Rivera', time: '30m ago', unread: true },
    { id: 3, title: 'Plan expiring', desc: '5 memberships expire in 3 days', time: '1h ago', unread: false },
    { id: 4, title: 'Class at capacity', desc: 'HIIT Blast has reached max enrollment', time: '2h ago', unread: false },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 lg:px-6 transition-all duration-200"
        style={{
          backgroundColor: 'var(--header-bg)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: '1px solid var(--header-border)',
        }}
      >
        {/* Left section */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: 'var(--header-text-secondary)' }}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div>
            <h1 className="text-lg font-semibold leading-tight" style={{ color: 'var(--header-text)' }}>{meta.title}</h1>
            <p className="text-xs hidden sm:block" style={{ color: 'var(--header-text-muted)' }}>{meta.subtitle}</p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="hidden md:block relative">
            <AnimatePresence>
              {searchOpen ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                    style={{ color: 'var(--header-text-muted)' }}
                  />
                  <input
                    type="text"
                    placeholder="Search members, trainers..."
                    className="h-9 w-full rounded-lg pl-9 pr-8 text-sm transition-all focus:outline-none"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      border: '1px solid var(--input-border)',
                      color: 'var(--input-text)',
                    }}
                    autoFocus
                    onBlur={() => setSearchOpen(false)}
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded"
                    style={{ color: 'var(--header-text-muted)' }}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="h-9 w-9 rounded-lg flex items-center justify-center transition-all"
                  style={{ color: 'var(--header-text-secondary)' }}
                >
                  <Search className="h-4 w-4" />
                </button>
              )}
            </AnimatePresence>
          </div>

          {/* Date filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="hidden md:flex items-center gap-1.5 h-9 px-3 rounded-lg text-sm font-medium transition-all"
                style={{ color: 'var(--header-text-secondary)' }}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Today</span>
                <ChevronDown className="h-3.5 w-3.5" style={{ color: 'var(--header-text-muted)' }} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {['Today', 'Yesterday', 'Last 7 days', 'Last 30 days', 'This month', 'Custom range'].map((range) => (
                <DropdownMenuItem key={range} onClick={() => toast({ type: 'info', title: 'Date filter applied', message: `Showing data for: ${range}` })}>
                  {range}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Add button */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 active:bg-primary-800 transition-all shadow-sm hover:shadow">
                <Plus className="h-4 w-4" />
                <span>Add New</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => { navigate('/members'); }}>
                <Users className="h-4 w-4" style={{ color: 'var(--dropdown-label)' }} />
                <span>Add Member</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => { navigate('/trainers'); }}>
                <UserCog className="h-4 w-4" style={{ color: 'var(--dropdown-label)' }} />
                <span>Add Trainer</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => { navigate('/classes'); }}>
                <CalendarDays className="h-4 w-4" style={{ color: 'var(--dropdown-label)' }} />
                <span>Add Class</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => { navigate('/plans'); }}>
                <CreditCard className="h-4 w-4" style={{ color: 'var(--dropdown-label)' }} />
                <span>New Plan</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <div className="relative">
            <button
              onClick={() => setThemeDialogOpen(!themeDialogOpen)}
              className="h-9 w-9 rounded-lg flex items-center justify-center transition-all"
              style={{ color: 'var(--header-text-secondary)' }}
            >
              <Palette className="h-4 w-4" />
            </button>
            <ThemeToggleDialog open={themeDialogOpen} onOpenChange={setThemeDialogOpen} />
          </div>

          {/* Notifications */}
          <div className="relative">
            <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
              <DropdownMenuTrigger asChild>
                <button
                  className="relative h-9 w-9 rounded-lg flex items-center justify-center transition-all"
                  style={{ color: 'var(--header-text-secondary)' }}
                >
                  <Bell className="h-4 w-4" />
                  <span
                    className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500"
                    style={{ boxShadow: '0 0 0 2px var(--ring-color)' }}
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="px-3 py-2 flex items-center justify-between">
                  <span className="text-sm font-semibold" style={{ color: 'var(--dropdown-item-text)' }}>Notifications</span>
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium" onClick={() => toast({ type: 'success', title: 'All notifications marked as read' })}>Mark all read</button>
                </div>
                <DropdownMenuSeparator />
                {notifications.map((notif) => (
                  <DropdownMenuItem key={notif.id} className="flex flex-col items-start gap-1 py-2.5 px-3">
                    <div className="flex items-start justify-between w-full">
                      <div className="flex items-center gap-2">
                        {notif.unread && <span className="h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0" />}
                        <span className="text-sm font-medium" style={{ color: 'var(--dropdown-item-text)' }}>{notif.title}</span>
                      </div>
                      <span className="text-xs" style={{ color: 'var(--dropdown-label)' }}>{notif.time}</span>
                    </div>
                    <p className="text-xs ml-3" style={{ color: 'var(--dropdown-label)' }}>{notif.desc}</p>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center text-xs text-primary-600 hover:text-primary-700 font-medium py-2" onClick={() => toast({ type: 'info', title: 'All caught up!', message: 'You have viewed all notifications' })}>
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Profile */}
          <DropdownMenu open={profileOpen} onOpenChange={setProfileOpen}>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center gap-2 p-1 rounded-lg transition-all"
              >
                <Avatar name="Alex Morgan" size="sm" status="online" />
                <ChevronDown className="h-3.5 w-3.5 hidden sm:block" style={{ color: 'var(--header-text-muted)' }} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div>
                  <p className="font-medium" style={{ color: 'var(--dropdown-item-text)' }}>Alex Morgan</p>
                  <p className="text-xs font-normal" style={{ color: 'var(--dropdown-label)' }}>alex@fitcore.gym</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="h-4 w-4" style={{ color: 'var(--dropdown-label)' }} />
                <span>My Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="h-4 w-4" style={{ color: 'var(--dropdown-label)' }} />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-rose-600 focus:text-rose-600" onClick={() => { logout(); navigate('/login'); }}>
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </>
  );
};

export { Header };
