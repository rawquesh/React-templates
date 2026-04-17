import * as Popover from '@radix-ui/react-popover';
import { Sun, Moon, Star, Check } from 'lucide-react';
import type { ThemeName } from '../../theme/themes';
import { themes } from '../../theme/themes';

const themeIcons: Record<ThemeName, React.ReactNode> = {
  theme1: <Sun size={15} />,
  theme2: <Moon size={15} />,
  theme3: <Star size={15} />,
};

interface ThemeSwitcherProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

export function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium bg-surface border border-default hover:border-primary/30 hover:bg-tertiary transition-all duration-150 cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <span
            className="flex items-center justify-center"
            style={{ color: 'var(--color-primary)' }}
          >
            {themeIcons[currentTheme]}
          </span>
          <span className="hidden sm:inline">{themes[currentTheme].label}</span>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          className="z-[9999] w-72 p-2 bg-surface border border-default rounded-2xl shadow-lg"
        >
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
            Appearance
          </p>
          <div className="space-y-1.5">
            {(['theme1', 'theme2', 'theme3'] as ThemeName[]).map((themeKey) => {
              const theme = themes[themeKey];
              const isActive = currentTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  onClick={() => onThemeChange(themeKey)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-150 cursor-pointer text-left ${isActive ? '' : 'hover:ring-1'}`}
                  style={{
                    backgroundColor: isActive ? 'var(--color-primary-soft)' : 'transparent',
                    boxShadow: isActive ? 'inset 0 0 0 1px var(--color-primary)' : 'inset 0 0 0 1px var(--color-border)',
                  }}
                >
                  <div className="flex gap-1.5 shrink-0">
                    <div
                      className="w-8 h-8 rounded-lg border flex items-center justify-center"
                      style={{
                        backgroundColor: 'var(--color-bg)',
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: theme.preview.sidebar }}
                      />
                    </div>
                    <div
                      className="w-8 h-8 rounded-lg border flex items-center justify-center"
                      style={{
                        backgroundColor: theme.preview.page,
                        borderColor: 'var(--color-border)',
                      }}
                    >
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: 'var(--color-border)' }}
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                      {theme.label}
                    </p>
                    <p className="text-[11px] truncate" style={{ color: 'var(--color-text-muted)' }}>
                      {theme.description}
                    </p>
                  </div>
                  {isActive && (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      <Check size={11} className="text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
