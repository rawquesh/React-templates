import { useState } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useAuth } from '@/contexts/AuthContext';

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--page-bg)' }}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div
        className={cn(
          'transition-all duration-200 min-h-screen',
          collapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
        )}
      >
        <Header
          onMobileMenuToggle={() => setMobileOpen(!mobileOpen)}
        />

        <main className="p-4 lg:p-6" style={{ color: 'var(--text-primary)' }}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' as const }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export { AppLayout };
