import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'muted';
  size?: 'sm' | 'md';
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'sm', children, ...props }, ref) => {
    const base = 'inline-flex items-center gap-1 rounded-full font-medium ring-1 ring-inset';
    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-sm',
    };

    const variantStyles: Record<string, React.CSSProperties> = {
      default: { backgroundColor: 'var(--sidebar-active-bg)', color: 'var(--sidebar-active-text)' },
      success: { backgroundColor: '#d1fae5', color: '#065f46' },
      warning: { backgroundColor: '#fef3c7', color: '#92400e' },
      danger: { backgroundColor: '#ffe4e6', color: '#9f1239' },
      info: { backgroundColor: '#cffafe', color: '#164e63' },
      purple: { backgroundColor: '#ede9fe', color: '#4c1d95' },
      muted: { backgroundColor: 'var(--border-subtle)', color: 'var(--text-muted)' },
    };

    return (
      <span
        className={cn(base, sizes[size], className)}
        style={variantStyles[variant]}
        ref={ref}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
export { Badge };
