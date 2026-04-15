import * as ProgressPrimitive from '@radix-ui/react-progress';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max?: number;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const Progress = ({ value, max = 100, variant = 'default', size = 'md', showLabel, className }: ProgressProps) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  const colors = {
    default: 'bg-primary-600',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
  };

  const heights = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className="space-y-1">
      <ProgressPrimitive.Root
        className={cn('relative overflow-hidden rounded-full bg-gray-100', heights[size], className)}
        value={value}
        max={max}
      >
        <ProgressPrimitive.Indicator
          className={cn('h-full rounded-full transition-all duration-500', colors[variant])}
          style={{ width: `${pct}%` }}
        />
      </ProgressPrimitive.Root>
      {showLabel && (
        <span className="text-xs text-text-muted font-medium">{Math.round(pct)}%</span>
      )}
    </div>
  );
};

export { Progress };
