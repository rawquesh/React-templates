import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            >
              {icon}
            </div>
          )}
          <input
            className={cn(
              'flex h-9 w-full rounded-lg px-3 py-2 text-sm transition-all duration-200',
              'focus:outline-none focus:ring-2',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'file:border-0 file:bg-transparent file:text-sm file:font-medium',
              icon && 'pl-9',
              className
            )}
            style={{
              backgroundColor: 'var(--input-bg)',
              border: error ? undefined : '1px solid var(--input-border)',
              borderColor: error ? '#fca5a5' : 'var(--input-border)',
              color: 'var(--input-text)',
              boxShadow: error ? undefined : 'none',
            }}
            ref={ref}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-rose-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export { Input };
