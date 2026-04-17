import React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/cn';

interface TabItem {
  value: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  tabs: TabItem[];
  className?: string;
  variant?: 'default' | 'pill' | 'underline';
}

export function Tabs({ value, onValueChange, tabs, className, variant = 'default' }: TabsProps) {
  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange} className={className}>
      <TabsPrimitive.List
        className={cn(
          'flex items-center gap-1 overflow-x-auto scrollbar-hide',
          variant === 'pill' && 'bg-tertiary rounded-xl p-1',
          variant === 'underline' && 'border-b border-default',
          className
        )}
      >
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger
            key={tab.value}
            value={tab.value}
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-xl',
              'transition-all duration-150 cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-primary)',
              variant === 'default' && 'data-[state=active]:bg-primary-soft text-primary data-[state=active]:text-primary text-muted hover:text-primary',
              variant === 'pill' && 'data-[state=active]:bg-surface shadow-sm text-primary data-[state=active]:text-primary text-muted hover:text-primary',
              variant === 'underline' && 'data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-muted hover:text-primary',
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-tertiary text-muted">
                {tab.count}
              </span>
            )}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
    </TabsPrimitive.Root>
  );
}

export function TabContent({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TabsPrimitive.Content value={value} className="outline-none mt-4">
      {children}
    </TabsPrimitive.Content>
  );
}
