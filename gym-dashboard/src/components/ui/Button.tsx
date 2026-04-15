import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    const base = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none';

    const variants = {
      primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 shadow-sm hover:shadow-md',
      secondary: 'text-primary transition-all duration-200 shadow-sm',
      outline: 'border transition-all duration-200',
      ghost: 'transition-all duration-200',
      danger: 'bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800 shadow-sm hover:shadow-md',
      success: 'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 shadow-sm hover:shadow-md',
    };

    const variantStyles: Record<string, React.CSSProperties> = {
      secondary: {
        backgroundColor: 'var(--btn-secondary-bg)',
        borderColor: 'var(--btn-secondary-border)',
        color: 'var(--btn-secondary-text)',
      },
      outline: {
        borderColor: 'var(--btn-outline-border)',
        color: 'var(--btn-outline-text)',
      },
      ghost: {
        color: 'var(--btn-ghost-text)',
      },
    };

    const sizes = {
      sm: 'h-8 px-3 text-xs',
      md: 'h-9 px-4 text-sm',
      lg: 'h-11 px-6 text-base',
      icon: 'h-9 w-9',
    };

    const style: React.CSSProperties = {
      ...(variant !== 'primary' && variant !== 'danger' && variant !== 'success'
        ? variantStyles[variant]
        : {}),
    };

    // For hover states on secondary/outline/ghost, we apply them via class
    const hoverStyle: React.CSSProperties =
      variant === 'secondary'
        ? { backgroundColor: 'var(--btn-secondary-hover)' }
        : variant === 'outline'
          ? { backgroundColor: 'var(--btn-outline-hover-bg)', color: 'var(--btn-outline-hover-text)' }
          : variant === 'ghost'
            ? { backgroundColor: 'var(--btn-ghost-hover-bg)', color: 'var(--btn-ghost-hover-text)' }
            : {};

    const activeStyle: React.CSSProperties =
      variant === 'ghost'
        ? { backgroundColor: 'var(--btn-ghost-active-bg)' }
        : {};

    return (
      <Comp
        className={cn(base, variants[variant], sizes[size], className)}
        style={style}
        ref={ref}
        disabled={disabled || loading}
        onMouseEnter={(e) => {
          Object.assign(e.currentTarget.style, hoverStyle);
        }}
        onMouseLeave={(e) => {
          Object.assign(e.currentTarget.style, style);
        }}
        onMouseDown={(e) => {
          Object.assign(e.currentTarget.style, { ...style, ...activeStyle });
        }}
        onMouseUp={(e) => {
          Object.assign(e.currentTarget.style, hoverStyle);
        }}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';
export { Button };
