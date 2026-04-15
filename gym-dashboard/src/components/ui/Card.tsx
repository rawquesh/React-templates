import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'bordered';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, padding = 'md', ...props }, ref) => {
    const base = 'rounded-xl transition-all duration-200';
    const variants = {
      default: 'border',
      glass: 'border',
      bordered: 'border',
    };
    const paddings = {
      none: '',
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
    };

    const isDefault = variant === 'default';
    const isGlass = variant === 'glass';
    const isBordered = variant === 'bordered';

    return (
      <div
        className={cn(base, variants[variant], paddings[padding], className)}
        style={{
          backgroundColor: isGlass
            ? 'rgba(255, 255, 255, 0.85)'
            : isBordered
              ? 'transparent'
              : 'var(--card-bg)',
          borderColor: isBordered ? 'var(--border-default)' : 'var(--card-border)',
          boxShadow: isDefault
            ? 'var(--card-shadow)'
            : isGlass
              ? '0 1px 3px rgba(0,0,0,0.05),0 4px 12px rgba(0,0,0,0.04),0 0 0 1px rgba(0,0,0,0.02)'
              : 'none',
          color: 'var(--text-primary)',
        }}
        ref={ref}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';
export { Card };
