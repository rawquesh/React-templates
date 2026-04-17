import React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/cn';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function Select({ value, onValueChange, options, placeholder = 'Select...', label, className, size = 'md' }: SelectProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <label className="text-sm font-medium text-secondary">{label}</label>}
      <SelectPrimitive.Root value={value} onValueChange={onValueChange}>
        <SelectPrimitive.Trigger
          className={cn(
            'inline-flex items-center justify-between rounded-xl border border-default bg-input',
            'text-input placeholder:text-input-placeholder',
            'focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-transparent',
            'transition-all duration-150',
            size === 'sm' ? 'h-8 px-2.5 text-xs gap-1.5' : 'h-10 px-3 text-sm gap-2'
          )}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon>
            <ChevronDown size={14} className="text-muted" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className="z-[9999] bg-surface border border-default rounded-xl shadow-lg p-1 min-w-[8rem] overflow-hidden"
          >
            <SelectPrimitive.Viewport>
              {options.map((opt) => (
                <SelectPrimitive.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled ?? false}
                  className={cn(
                    'relative flex items-center gap-2 px-2.5 py-2 text-sm rounded-lg cursor-pointer',
                    'text-primary outline-none select-none',
                    'data-[highlighted]:bg-tertiary',
                    'data-[disabled]:opacity-50 data-[disabled]:pointer-events-none',
                  )}
                >
                  <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="ml-auto">
                    <Check size={14} className="text-primary" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
}
