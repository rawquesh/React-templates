import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  iconColor?: string;
  className?: string;
}

export function StatCard({ label, value, change, changeLabel, icon, iconColor = 'text-[var(--color-primary)]', className = '' }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className={`bg-white rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5 shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[var(--color-text-muted)] truncate">{label}</p>
          <p className="text-2xl font-bold text-[var(--color-text)] mt-1.5 truncate">{value}</p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {isPositive && <TrendingUp className="w-3.5 h-3.5 text-[var(--color-success)]" />}
              {isNegative && <TrendingDown className="w-3.5 h-3.5 text-[var(--color-danger)]" />}
              <span className={`text-xs font-semibold ${isPositive ? 'text-[var(--color-success)]' : 'text-[var(--color-danger)]'}`}>
                {isPositive ? '+' : ''}{change.toFixed(1)}%
              </span>
              {changeLabel && (
                <span className="text-xs text-[var(--color-text-muted)]">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className={`flex-shrink-0 w-11 h-11 rounded-[var(--radius-lg)] flex items-center justify-center ${iconColor} bg-current/10`}>
            <span className={iconColor}>{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
}
