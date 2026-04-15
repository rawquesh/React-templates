import type { ReactNode } from 'react';
import { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  count?: number;
  icon?: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
  variant?: 'default' | 'pills' | 'underline';
}

export function Tabs({ tabs, value, onChange, className = '', variant = 'default' }: TabsProps) {
  if (variant === 'pills') {
    return (
      <div className={`flex flex-wrap gap-1.5 ${className}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-full)] text-sm font-medium transition-all duration-150 cursor-pointer ${
              value === tab.id
                ? 'bg-[var(--color-primary)] text-white shadow-sm'
                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--color-text)]'
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && (
              <span className={`text-xs px-1.5 py-0.5 rounded-[var(--radius-full)] ${value === tab.id ? 'bg-white/20' : 'bg-[var(--color-neutral-200)] text-[var(--color-text-secondary)]'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'underline') {
    return (
      <div className={`flex border-b border-[var(--color-border)] ${className}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-2 px-1 py-2.5 mr-6 text-sm font-medium border-b-2 transition-all duration-150 cursor-pointer ${
              value === tab.id
                ? 'border-[var(--color-primary)] text-[var(--color-primary)]'
                : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-[var(--color-neutral-300)]'
            }`}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && (
              <span className={`text-xs px-1.5 py-0.5 rounded-[var(--radius-full)] ${value === tab.id ? 'bg-primary-soft text-[var(--color-primary)]' : 'bg-[var(--color-neutral-200)] text-[var(--color-text-secondary)]'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1 p-1 bg-[var(--color-neutral-100)] rounded-[var(--radius)] ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-sm font-medium transition-all duration-150 cursor-pointer ${
            value === tab.id
              ? 'bg-white text-[var(--color-text)] shadow-sm'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
          }`}
        >
          {tab.icon}
          {tab.label}
          {tab.count !== undefined && (
            <span className={`text-xs px-1.5 py-0.5 rounded-[var(--radius-full)] ${value === tab.id ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'bg-[var(--color-neutral-300)] text-[var(--color-text-secondary)]'}`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

interface TabPanelProps {
  children: ReactNode;
  value: string;
  activeTab: string;
}

export function TabPanel({ children, value, activeTab }: TabPanelProps) {
  if (value !== activeTab) return null;
  return <>{children}</>;
}
