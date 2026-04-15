import { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { THEMES, useTheme, type ThemeId } from './ThemeContext';

interface ThemePreviewProps {
  themeId: ThemeId;
}

function ThemePreview({ themeId }: ThemePreviewProps) {
  if (themeId === 'sidebar-dark') {
    return (
      <div className="flex rounded-[var(--radius)] overflow-hidden border border-[var(--color-border)] h-14 w-full">
        {/* Sidebar */}
        <div className="w-8 bg-[#0f172a] flex flex-col items-center pt-2 gap-1.5">
          <div className="w-5 h-1.5 rounded-sm bg-[#334155]" />
          <div className="w-5 h-1.5 rounded-sm bg-[#1d4ed8]" />
          <div className="w-5 h-1.5 rounded-sm bg-[#334155]" />
          <div className="w-5 h-1.5 rounded-sm bg-[#334155]" />
        </div>
        {/* Page */}
        <div className="flex-1 bg-[#f8fafc] flex flex-col p-1.5 gap-1">
          <div className="h-2 flex-1 bg-[#e2e8f0] rounded-sm" />
          <div className="h-2 flex-1 bg-[#e2e8f0] rounded-sm" />
          <div className="h-2 flex-1 bg-[#2563eb] rounded-sm w-2/3" />
        </div>
      </div>
    );
  }

  if (themeId === 'sidebar-light') {
    return (
      <div className="flex rounded-[var(--radius)] overflow-hidden border border-[var(--color-border)] h-14 w-full">
        {/* Sidebar */}
        <div className="w-8 bg-[#ffffff] flex flex-col items-center pt-2 gap-1.5 border-r border-[#e2e8f0]">
          <div className="w-5 h-1.5 rounded-sm bg-[#e2e8f0]" />
          <div className="w-5 h-1.5 rounded-sm bg-[#2563eb]" />
          <div className="w-5 h-1.5 rounded-sm bg-[#e2e8f0]" />
          <div className="w-5 h-1.5 rounded-sm bg-[#e2e8f0]" />
        </div>
        {/* Page */}
        <div className="flex-1 bg-[#f8fafc] flex flex-col p-1.5 gap-1">
          <div className="h-2 flex-1 bg-[#e2e8f0] rounded-sm" />
          <div className="h-2 flex-1 bg-[#e2e8f0] rounded-sm" />
          <div className="h-2 flex-1 bg-[#2563eb] rounded-sm w-2/3" />
        </div>
      </div>
    );
  }

  // dark theme
  return (
    <div className="flex rounded-[var(--radius)] overflow-hidden border border-[#334155] h-14 w-full">
      {/* Sidebar */}
      <div className="w-8 bg-[#0f172a] flex flex-col items-center pt-2 gap-1.5">
        <div className="w-5 h-1.5 rounded-sm bg-[#334155]" />
        <div className="w-5 h-1.5 rounded-sm bg-[#1d4ed8]" />
        <div className="w-5 h-1.5 rounded-sm bg-[#334155]" />
        <div className="w-5 h-1.5 rounded-sm bg-[#334155]" />
      </div>
      {/* Page */}
      <div className="flex-1 bg-[#0f172a] flex flex-col p-1.5 gap-1">
        <div className="h-2 flex-1 bg-[#334155] rounded-sm" />
        <div className="h-2 flex-1 bg-[#334155] rounded-sm" />
        <div className="h-2 flex-1 bg-[#2563eb] rounded-sm w-2/3" />
      </div>
    </div>
  );
}

interface ThemeToggleProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ThemeToggle({ open, onOpenChange }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  const handleSelect = (id: ThemeId) => {
    setTheme(id);
    onOpenChange(false);
  };

  return (
    <>
      <div className="relative">
        {open && (
          <div className="fixed inset-0 z-40" onClick={() => onOpenChange(false)} />
        )}
        {open && (
          <div className="absolute right-0 top-full mt-2 w-72 bg-[var(--color-surface)] rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)] border border-[var(--color-border)] z-50 overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-[var(--color-border)] flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-[var(--radius)] bg-[var(--color-primary)]/10 flex items-center justify-center">
                <Palette className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">Appearance</p>
                <p className="text-xs text-[var(--color-text-muted)]">Choose your theme</p>
              </div>
            </div>

            {/* Theme options */}
            <div className="p-3 grid grid-cols-1 gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleSelect(t.id)}
                  className={`w-full text-left rounded-[var(--radius-lg)] p-3 border transition-all duration-150 cursor-pointer ${
                    theme === t.id
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 shadow-sm'
                      : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-neutral-50)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <ThemePreview themeId={t.id} />
                    {theme === t.id && (
                      <div className="w-5 h-5 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0 mt-8">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <p className={`text-sm font-medium ${theme === t.id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>
                    {t.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{t.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
