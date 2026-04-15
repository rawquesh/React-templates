import type { ReactNode } from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

export function Toggle({ checked, onChange, label, description, disabled, size = 'md' }: ToggleProps) {
  return (
    <label className={`flex items-start gap-3 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex flex-shrink-0 rounded-full transition-colors duration-200 focus:outline-none cursor-pointer ${
          checked
            ? 'bg-[var(--color-primary)]'
            : 'bg-[var(--color-neutral-300)]'
        } ${size === 'sm' ? 'h-5 w-9' : 'h-6 w-11'}`}
      >
        <span
          className={`inline-block rounded-full bg-white shadow-sm transform transition-transform duration-200 ${
            size === 'sm' ? 'h-4 w-4 mt-0.5' : 'h-5 w-5 mt-0.5'
          } ${checked ? (size === 'sm' ? 'translate-x-4' : 'translate-x-5') : 'translate-x-0.5'}`}
        />
      </button>
      {(label || description) && (
        <div className="flex-1">
          {label && <span className="text-sm font-medium text-[var(--color-text)] block">{label}</span>}
          {description && <span className="text-xs text-[var(--color-text-muted)] block mt-0.5">{description}</span>}
        </div>
      )}
    </label>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'danger';
  showLabel?: boolean;
  className?: string;
}

const sizeMap = { sm: 'h-1', md: 'h-2', lg: 'h-3' };
const colorMap = {
  primary: 'bg-[var(--color-primary)]',
  success: 'bg-[var(--color-success)]',
  warning: 'bg-[var(--color-warning)]',
  danger: 'bg-[var(--color-danger)]',
};

export function ProgressBar({ value, max = 100, size = 'md', color = 'primary', showLabel, className = '' }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={`w-full ${className}`}>
      <div className={`w-full bg-[var(--color-neutral-200)] rounded-full overflow-hidden ${sizeMap[size]}`}>
        <div className={`h-full rounded-full transition-all duration-500 ${colorMap[color]}`} style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="text-xs text-[var(--color-text-muted)] mt-1 block">{Math.round(pct)}%</span>}
    </div>
  );
}
