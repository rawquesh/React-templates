import type { ReactNode } from 'react';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'active' | 'draft' | 'archived' | 'scheduled' | 'expired' | 'paused' | 'paid' | 'refunded' | 'failed';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'bg-primary-soft text-[var(--color-primary)] border-[var(--color-primary-border)]',
  success: 'bg-success-soft text-[var(--color-success-text)] border-[var(--color-success)]/20',
  warning: 'bg-warning-soft text-[var(--color-warning-text)] border-[var(--color-warning)]/20',
  danger: 'bg-danger-soft text-[var(--color-danger-text)] border-[var(--color-danger)]/20',
  info: 'bg-info-soft text-[var(--color-info-text)] border-[var(--color-info)]/20',
  neutral: 'bg-neutral-100 text-[var(--color-text-secondary)] border-[var(--color-neutral-300)]/50',
  pending: 'bg-warning-soft text-[var(--color-warning-text)] border-[var(--color-warning)]/20',
  processing: 'bg-info-soft text-[var(--color-info-text)] border-[var(--color-info)]/20',
  shipped: 'bg-primary-soft text-[var(--color-primary)] border-[var(--color-primary-border)]',
  delivered: 'bg-success-soft text-[var(--color-success-text)] border-[var(--color-success)]/20',
  cancelled: 'bg-neutral-100 text-[var(--color-text-secondary)] border-[var(--color-neutral-300)]/50',
  active: 'bg-success-soft text-[var(--color-success-text)] border-[var(--color-success)]/20',
  draft: 'bg-neutral-100 text-[var(--color-text-secondary)] border-[var(--color-neutral-300)]/50',
  archived: 'bg-neutral-100 text-[var(--color-text-muted)] border-[var(--color-neutral-300)]/50',
  scheduled: 'bg-info-soft text-[var(--color-info-text)] border-[var(--color-info)]/20',
  expired: 'bg-neutral-100 text-[var(--color-text-muted)] border-[var(--color-neutral-300)]/50',
  paused: 'bg-warning-soft text-[var(--color-warning-text)] border-[var(--color-warning)]/20',
  paid: 'bg-success-soft text-[var(--color-success-text)] border-[var(--color-success)]/20',
  refunded: 'bg-info-soft text-[var(--color-info-text)] border-[var(--color-info)]/20',
  failed: 'bg-danger-soft text-[var(--color-danger-text)] border-[var(--color-danger)]/20',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'text-[10px] px-1.5 py-0.5 gap-1',
  md: 'text-xs px-2 py-1 gap-1.5',
  lg: 'text-sm px-2.5 py-1 gap-2',
};

export function Badge({ variant = 'neutral', size = 'md', children, dot, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-[var(--radius-full)] border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full bg-current flex-shrink-0`} />
      )}
      {children}
    </span>
  );
}
