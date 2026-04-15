import { useRef, useEffect } from 'react';
import { Palette, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme, type Theme } from '@/contexts/ThemeContext';

function ThemePreview({ themeId }: { themeId: Theme }) {
  if (themeId === 'sidebar-light') {
    return (
      <div className="flex rounded-lg overflow-hidden border border-gray-200 h-14 w-full">
        <div className="w-8 bg-white flex flex-col items-center pt-2 gap-1.5 border-r border-gray-200">
          <div className="w-5 h-1.5 rounded-sm bg-gray-200" />
          <div className="w-5 h-1.5 rounded-sm bg-blue-600" />
          <div className="w-5 h-1.5 rounded-sm bg-gray-200" />
          <div className="w-5 h-1.5 rounded-sm bg-gray-200" />
        </div>
        <div className="flex-1 bg-slate-50 flex flex-col p-1.5 gap-1">
          <div className="h-2 flex-1 bg-gray-200 rounded-sm" />
          <div className="h-2 flex-1 bg-gray-200 rounded-sm" />
          <div className="h-2 flex-1 bg-blue-600 rounded-sm w-2/3" />
        </div>
      </div>
    );
  }

  if (themeId === 'sidebar-dark') {
    return (
      <div className="flex rounded-lg overflow-hidden border border-gray-200 h-14 w-full">
        <div className="w-8 bg-slate-900 flex flex-col items-center pt-2 gap-1.5">
          <div className="w-5 h-1.5 rounded-sm bg-slate-700" />
          <div className="w-5 h-1.5 rounded-sm bg-blue-600" />
          <div className="w-5 h-1.5 rounded-sm bg-slate-700" />
          <div className="w-5 h-1.5 rounded-sm bg-slate-700" />
        </div>
        <div className="flex-1 bg-slate-50 flex flex-col p-1.5 gap-1">
          <div className="h-2 flex-1 bg-gray-200 rounded-sm" />
          <div className="h-2 flex-1 bg-gray-200 rounded-sm" />
          <div className="h-2 flex-1 bg-blue-600 rounded-sm w-2/3" />
        </div>
      </div>
    );
  }

  // dark theme
  return (
    <div className="flex rounded-lg overflow-hidden border border-slate-700 h-14 w-full">
      <div className="w-8 bg-slate-900 flex flex-col items-center pt-2 gap-1.5">
        <div className="w-5 h-1.5 rounded-sm bg-slate-700" />
        <div className="w-5 h-1.5 rounded-sm bg-blue-600" />
        <div className="w-5 h-1.5 rounded-sm bg-slate-700" />
        <div className="w-5 h-1.5 rounded-sm bg-slate-700" />
      </div>
      <div className="flex-1 bg-slate-950 flex flex-col p-1.5 gap-1">
        <div className="h-2 flex-1 bg-slate-800 rounded-sm" />
        <div className="h-2 flex-1 bg-slate-800 rounded-sm" />
        <div className="h-2 flex-1 bg-blue-600 rounded-sm w-2/3" />
      </div>
    </div>
  );
}

interface ThemeToggleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ThemeToggleDialog({ open, onOpenChange }: ThemeToggleDialogProps) {
  const { theme, setTheme, themes } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onOpenChange(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full mt-2 w-72 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)] border z-50 overflow-hidden"
      style={{
        backgroundColor: 'var(--dropdown-bg)',
        borderColor: 'var(--dropdown-border)',
      }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center gap-2.5"
        style={{ borderBottom: '1px solid var(--dropdown-separator)' }}
      >
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: 'var(--sidebar-active-bg)' }}
        >
          <Palette className="w-4 h-4 text-primary-600" />
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: 'var(--dropdown-item-text)' }}>Appearance</p>
          <p className="text-xs" style={{ color: 'var(--dropdown-label)' }}>Choose your theme</p>
        </div>
      </div>

      {/* Theme options */}
      <div className="p-3 grid grid-cols-1 gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => { setTheme(t.id); onOpenChange(false); }}
            className={cn(
              'w-full text-left rounded-xl p-3 border transition-all duration-150 cursor-pointer',
              theme === t.id
                ? 'border-primary-500 shadow-sm'
                : 'hover:border-gray-200'
            )}
            style={{
              backgroundColor: theme === t.id ? 'var(--sidebar-active-bg)' : 'transparent',
              borderColor: theme === t.id ? '#3b82f6' : 'var(--dropdown-border)',
            }}
          >
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <ThemePreview themeId={t.id} />
              {theme === t.id && (
                <div className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0 mt-8">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <p
              className="text-sm font-medium"
              style={{ color: theme === t.id ? 'var(--sidebar-active-text)' : 'var(--dropdown-item-text)' }}
            >
              {t.name}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--dropdown-label)' }}>{t.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
