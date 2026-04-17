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
  const getTriggerClass = () => {
    const base = 'inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none';

    if (variant === 'underline') {
      return cn(
        base,
        'rounded-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary',
        'text-muted hover:text-primary'
      );
    }

    if (variant === 'pill') {
      return cn(
        base,
        'data-[state=active]:bg-primary-soft data-[state=active]:text-primary',
        'text-muted hover:text-primary'
      );
    }

    return cn(
      base,
      'data-[state=active]:bg-primary-soft data-[state=active]:text-primary',
      'text-muted hover:text-primary'
    );
  };

  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange} className={className}>
      <TabsPrimitive.List
        className={cn(
          'flex items-center flex-wrap gap-1',
          variant === 'pill' && 'bg-tertiary rounded-xl p-1',
          variant === 'underline' && 'border-b border-default',
          className
        )}
      >
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger
            key={tab.value}
            value={tab.value}
            className={getTriggerClass()}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-0.5 px-1 py-0.5 text-[10px] font-semibold rounded-full bg-tertiary text-muted">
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
