import React from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '../../lib/cn';
import type { ThemeName } from '../../theme/themes';
import { themes } from '../../theme/themes';

const iconMap: Record<string, React.ReactNode> = {
  Sun: <Sun size={14} />,
  Moon: <Moon size={14} />,
  Star: <Star size={14} />,
  Monitor: <Monitor size={14} />,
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
          className={cn(
            'flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl',
            'text-xs font-medium text-muted hover:text-primary',
            'bg-surface border border-default hover:border-primary/30',
            'hover:bg-tertiary transition-all duration-150 cursor-pointer'
          )}
        >
          <span className="text-primary">
            {iconMap[themes[currentTheme].icon] || <Sun size={14} />}
          </span>
          <span className="hidden sm:inline">{themes[currentTheme].label}</span>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          className="z-[9999] w-64 p-2 bg-surface border border-default rounded-xl shadow-lg"
        >
          <p className="px-2 py-1.5 text-xs font-semibold text-muted uppercase tracking-wider">Theme</p>
          <div className="mt-1 space-y-1">
            {(['theme1', 'theme2', 'theme3'] as ThemeName[]).map((themeKey) => {
              const theme = themes[themeKey];
              const isActive = currentTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  onClick={() => onThemeChange(themeKey)}
                  className={cn(
                    'w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl',
                    'transition-all duration-150 cursor-pointer text-left',
                    isActive
                      ? 'bg-primary-soft text-primary'
                      : 'text-primary hover:bg-tertiary'
                  )}
                >
                  <div
                    className="flex gap-1.5"
                  >
                    <div
                      className="w-5 h-5 rounded-md border border-default flex items-center justify-center"
                      style={{ backgroundColor: themeKey === 'theme1' ? '#f8fafc' : themeKey === 'theme2' ? '#0f172a' : '#0a0e1a' }}
                    >
                      <div
                        className="w-2.5 h-2.5 rounded-sm"
                        style={{ backgroundColor: themeKey === 'theme1' ? '#f1f5f9' : themeKey === 'theme2' ? '#f8fafc' : '#111827' }}
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{theme.label}</p>
                    <p className="text-[10px] text-muted">{theme.description}</p>
                  </div>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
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
