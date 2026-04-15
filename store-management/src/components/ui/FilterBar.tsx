import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface FilterChip {
  id: string;
  label: string;
}

interface FilterBarProps {
  filters: FilterChip[];
  onRemove: (id: string) => void;
  onClearAll?: () => void;
  className?: string;
}

export function FilterBar({ filters, onRemove, onClearAll, className = '' }: FilterBarProps) {
  if (filters.length === 0) return null;

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      <span className="text-xs font-medium text-[var(--color-text-muted)]">Active filters:</span>
      {filters.map((filter) => (
        <span
          key={filter.id}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-primary)]/5 border border-[var(--color-primary-border)] rounded-[var(--radius-full)] text-xs font-medium text-[var(--color-primary)]"
        >
          {filter.label}
          <button
            onClick={() => onRemove(filter.id)}
            className="p-0.5 rounded-full hover:bg-[var(--color-primary)]/10 transition-colors cursor-pointer"
            aria-label={`Remove ${filter.label} filter`}
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      {onClearAll && (
        <button
          onClick={onClearAll}
          className="text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer ml-1"
        >
          Clear all
        </button>
      )}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, actions, breadcrumbs, className = '' }: PageHeaderProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {breadcrumbs}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">{title}</h1>
          {description && <p className="text-sm text-[var(--color-text-muted)] mt-1">{description}</p>}
        </div>
        {actions && <div className="flex items-center gap-3 flex-shrink-0">{actions}</div>}
      </div>
    </div>
  );
}

interface SectionCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function SectionCard({ title, subtitle, action, children, className = '', noPadding }: SectionCardProps) {
  return (
    <div className={`bg-white rounded-[var(--radius-lg)] border border-[var(--color-border)] shadow-sm ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 border-b border-[var(--color-border)]">
          <div>
            <h2 className="text-base font-semibold text-[var(--color-text)]">{title}</h2>
            {subtitle && <p className="text-sm text-[var(--color-text-muted)] mt-0.5">{subtitle}</p>}
          </div>
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-5'}>{children}</div>
    </div>
  );
}
