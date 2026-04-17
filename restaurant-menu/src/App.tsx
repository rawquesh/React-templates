import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Menu } from './pages/Menu';
import { Categories } from './pages/Categories';
import { Orders } from './pages/Orders';
import { Tables } from './pages/Tables';
import { Kitchen } from './pages/Kitchen';
import { Staff } from './pages/Staff';
import { Promotions } from './pages/Promotions';
import { Payments } from './pages/Payments';
import { Reports } from './pages/Reports';
import { Branches } from './pages/Branches';
import { Announcements } from './pages/Announcements';
import { SettingsPage } from './pages/Settings';
import { AppShell } from './components/layout/AppShell';
import type { ThemeName } from './theme/themes';

export function App() {
  const [theme, setTheme] = useState<ThemeName>('theme2');

  return (
    <div className={`theme-${theme}`}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <AppShell theme={theme} onThemeChange={setTheme} />
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="menu" element={<Menu />} />
            <Route path="categories" element={<Categories />} />
            <Route path="orders" element={<Orders />} />
            <Route path="tables" element={<Tables />} />
            <Route path="kitchen" element={<Kitchen />} />
            <Route path="staff" element={<Staff />} />
            <Route path="promotions" element={<Promotions />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reports" element={<Reports />} />
            <Route path="branches" element={<Branches />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
