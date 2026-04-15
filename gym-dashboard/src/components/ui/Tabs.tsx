import React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  tabs: { value: string; label: string; icon?: React.ReactNode }[];
  className?: string;
}

const Tabs = ({ value, onValueChange, tabs, className }: TabsProps) => {
  return (
    <TabsPrimitive.Root value={value} onValueChange={onValueChange} className={className}>
      <TabsPrimitive.List className="inline-flex items-center gap-0.5 rounded-lg bg-gray-100 p-1">
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger
            key={tab.value}
            value={tab.value}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 data-[state=active]:bg-white data-[state=active]:text-text-primary data-[state=active]:shadow-sm text-text-secondary hover:text-text-primary"
          >
            {tab.icon}
            {tab.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
    </TabsPrimitive.Root>
  );
};

export { Tabs };
