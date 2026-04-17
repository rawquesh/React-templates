import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Settings, X
} from 'lucide-react';
import { cn } from '../../lib/cn';
import { APP_CONFIG } from '../../config/appConfig';
import { Avatar } from '../ui/Avatar';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation();

  const renderNavItem = (item: { label: string; path: string; icon: React.ComponentType<{ size?: number; className?: string }> }, groupIndex: number, itemIndex: number) => {
    const isActive = location.pathname === item.path;
    const Icon = item.icon;

    return (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={onMobileClose}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-sm font-medium group relative"
        style={
          isActive
            ? {
                backgroundColor: 'var(--color-sidebar-bg-active)',
                color: 'var(--color-sidebar-text-active)',
              }
            : {
                backgroundColor: 'transparent',
                color: 'var(--color-sidebar-text)',
              }
        }
      >
        {isActive && (
          <motion.div
            layoutId="activeNav"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
            style={{ backgroundColor: 'var(--color-primary)' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        )}
        <span style={{ color: isActive ? 'var(--color-sidebar-text-active)' : 'var(--color-sidebar-icon)' }}>
          <Icon size={18} className="shrink-0" />
        </span>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden whitespace-nowrap"
              style={{ color: 'inherit' }}
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
      </NavLink>
    );
  };

  const sidebarContent = (
    <div
      className="flex flex-col h-full"
      style={{
        backgroundColor: 'var(--color-sidebar-bg)',
      }}
    >
      {/* Logo */}
      <div
        className={cn('flex items-center h-16 px-4', collapsed ? 'justify-center' : 'gap-3')}
        style={{ borderBottom: '1px solid var(--color-sidebar-border)' }}
      >
        <div
          className="w-9 h-9 rounded-xl bg-(--color-primary) flex items-center justify-center flex-shrink-0 shadow-md"
        >
          <span
            className="font-bold text-sm"
            style={{ color: 'var(--color-text-inverse)' }}
          >
            {APP_CONFIG.logo.initials}
          </span>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-w-0"
            >
              <h1
                className="text-sm font-bold truncate"
                style={{ color: 'var(--color-sidebar-text)' }}
              >
                {APP_CONFIG.name}
              </h1>
              <p
                className="text-[10px] truncate"
                style={{ color: 'var(--color-sidebar-text)' }}
              >
                {APP_CONFIG.tagline}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {APP_CONFIG.navGroups.map((group, gi) => (
          <div key={group.label}>
            <AnimatePresence>
              {!collapsed && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--color-sidebar-text)' }}
                >
                  {group.label}
                </motion.p>
              )}
            </AnimatePresence>
            <div className="space-y-0.5">
              {group.items.map((item, i) => renderNavItem(item, gi, i))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="p-3 space-y-0.5"
        style={{ borderTop: '1px solid var(--color-sidebar-border)' }}
      >
        <NavLink
          to="/settings"
          onClick={onMobileClose}
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl',
            'transition-all duration-150 text-sm font-medium',
            collapsed ? 'justify-center' : ''
          )}
          style={{ color: 'var(--color-sidebar-text)' }}
        >
          {/* <Settings size={18} style={{ color: 'var(--color-sidebar-icon)' }} />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence> */}
        </NavLink>

        {/* Profile */}
        <div
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl',
            collapsed ? 'justify-center' : ''
          )}
          style={{
            backgroundColor: 'var(--color-sidebar-bg-hover)',
            border: '1px solid var(--color-sidebar-border)',
          }}
        >
          <Avatar fallback="MC" size="sm" status="online" />
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold truncate" style={{ color: 'var(--color-sidebar-text)' }}>Maria Chen</p>
                <p className="text-[10px] truncate" style={{ color: 'var(--color-sidebar-text)' }}>Manager</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            className="fixed inset-0 backdrop-blur-sm z-40 lg:hidden"
            style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          />
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col h-screen sticky top-0 shrink-0 transition-all duration-300 ease-in-out"
        style={{
          backgroundColor: 'var(--color-sidebar-bg)',
          borderRight: '1px solid var(--color-sidebar-border)',
          width: collapsed ? 72 : 260,
        }}
      >
        {sidebarContent}
        {/* Collapse Toggle */}
        <button
          onClick={onToggle}
          className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full items-center justify-center shadow-sm z-10 cursor-pointer"
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Mobile sidebar */}
      <motion.aside
        initial={{ x: '-100%' }}
        animate={{ x: mobileOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="lg:hidden fixed inset-0 left-0 z-50 w-[260px] flex flex-col h-screen"
        style={{
          backgroundColor: 'var(--color-sidebar-bg)',
          borderRight: '1px solid var(--color-sidebar-border)',
        }}
      >
        <button
          onClick={onMobileClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl transition-colors cursor-pointer z-10"
          style={{ color: 'var(--color-sidebar-text)' }}
        >
          <X size={16} />
        </button>
        {sidebarContent}
      </motion.aside>
    </>
  );
}
