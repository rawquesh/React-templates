import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  position?: 'right' | 'left';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  footer?: ReactNode;
}

const sizeMap = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

export function Drawer({ open, onClose, title, description, children, position = 'right', size = 'md', footer }: DrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={`relative ml-auto bg-[var(--color-surface)] h-full shadow-xl flex flex-col w-full ${sizeMap[size]} max-w-full animate-in slide-in-from-right duration-300 ${position === 'right' ? 'ml-auto' : 'mr-auto'}`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--color-border)] flex-shrink-0">
          <div>
            {title && <h2 className="text-lg font-semibold text-[var(--color-text)]">{title}</h2>}
            {description && <p className="text-sm text-[var(--color-text-muted)] mt-0.5">{description}</p>}
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1.5 rounded-[var(--radius)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-neutral-100)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {children}
        </div>
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-neutral-50)] flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
