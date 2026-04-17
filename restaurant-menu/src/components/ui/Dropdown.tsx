import React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '../../lib/cn';

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

interface DropdownMenuContentProps {
  children: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  className?: string;
}

export function DropdownMenuContent({ children, align = 'end', sideOffset = 8, className }: DropdownMenuContentProps) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-[9999] min-w-[180px] p-1',
          'bg-surface border border-default rounded-xl shadow-lg',
          className
        )}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
}

interface DropdownMenuItemProps {
  children: React.ReactNode;
  onClick?: () => void;
  destructive?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  shortcut?: string;
}

export function DropdownMenuItem({
  children,
  onClick,
  destructive,
  disabled,
  icon,
  shortcut,
}: DropdownMenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex items-center gap-2 px-3 py-2 text-sm rounded-lg cursor-pointer outline-none select-none',
        'transition-colors duration-100',
        destructive
          ? 'text-danger data-[highlighted]:bg-danger-soft data-[highlighted]:text-danger'
          : 'text-primary data-[highlighted]:bg-tertiary data-[highlighted]:text-primary',
        'data-[disabled]:opacity-50 data-[disabled]:pointer-events-none',
        icon && 'pl-8 relative'
      )}
    >
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          {icon}
        </span>
      )}
      {children}
      {shortcut && (
        <span className="ml-auto text-[10px] text-muted font-mono">{shortcut}</span>
      )}
    </DropdownMenuPrimitive.Item>
  );
}

export function DropdownMenuSeparator() {
  return <DropdownMenuPrimitive.Separator className="my-1 h-px bg-default" />;
}

export function DropdownMenuLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <DropdownMenuPrimitive.Label className={cn('px-3 py-1.5 text-xs font-semibold text-muted uppercase tracking-wider', className)}>
      {children}
    </DropdownMenuPrimitive.Label>
  );
}
