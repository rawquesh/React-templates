import { Link } from 'react-router';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1 text-sm ${className}`}>
      <Link
        to="/dashboard"
        className="p-1 rounded-[var(--radius)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-neutral-100)] transition-colors"
        aria-label="Home"
      >
        <Home className="w-4 h-4" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight className="w-3.5 h-3.5 text-[var(--color-text-muted)]" />
          {item.href ? (
            <Link
              to={item.href}
              className="px-1.5 py-0.5 rounded-[var(--radius)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-neutral-100)] transition-colors font-medium"
            >
              {item.label}
            </Link>
          ) : (
            <span className="px-1.5 py-0.5 text-[var(--color-text)] font-medium">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
