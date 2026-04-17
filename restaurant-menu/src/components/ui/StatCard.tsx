import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  className?: string;
  delay?: number;
}

export function StatCard({ label, value, sublabel, change, changeLabel, icon, className, delay = 0 }: StatCardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn('bg-surface border border-default rounded-2xl p-5 shadow-sm relative overflow-hidden', className)}
    >
      {icon && (
        <div className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-tertiary flex items-center justify-center text-muted">
          {icon}
        </div>
      )}
      <p className="text-xs font-medium uppercase tracking-wider text-muted mb-2">{label}</p>
      <p className="text-2xl font-bold text-primary tracking-tight">{value}</p>
      {(sublabel || change !== undefined) && (
        <div className="flex items-center gap-1.5 mt-2">
          {change !== undefined && (
            <span className={cn(
              'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full',
              isPositive && 'bg-success-soft text-success',
              isNegative && 'bg-danger-soft text-danger',
              !isPositive && !isNegative && 'bg-tertiary text-muted'
            )}>
              {isPositive && <TrendingUp size={10} />}
              {isNegative && <TrendingDown size={10} />}
              {!isPositive && !isNegative && <Minus size={10} />}
              {change > 0 ? '+' : ''}{change}%
            </span>
          )}
          {sublabel && <span className="text-xs text-muted">{sublabel}</span>}
          {changeLabel && <span className="text-xs text-muted">{changeLabel}</span>}
        </div>
      )}
    </motion.div>
  );
}
