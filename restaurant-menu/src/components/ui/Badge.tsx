import React from 'react';
import { cn } from '../../lib/cn';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'muted';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-glass border border-default text-secondary',
  primary: 'bg-primary-soft text-primary border border-(--color-primary-border)',
  success: 'bg-success-soft text-success border border-(--color-success)/15',
  warning: 'bg-warning-soft text-warning border border-(--color-warning)/15',
  danger: 'bg-danger-soft text-danger border border-(--color-danger)/15',
  info: 'bg-info-soft text-info border border-(--color-info)/15',
  purple: 'bg-purple-soft text-purple border border-(--color-purple)/15',
  muted: 'bg-tertiary text-muted border border-default',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-muted',
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
  purple: 'bg-purple',
  muted: 'bg-muted',
};

export function Badge({ children, variant = 'default', size = 'sm', dot, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full whitespace-nowrap',
        variantStyles[variant],
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs',
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant])} />
      )}
      {children}
    </span>
  );
}
