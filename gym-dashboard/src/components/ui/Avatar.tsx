import React from 'react';
import { cn, getInitials } from '@/lib/utils';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'away' | 'available';
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, name, src, size = 'md', status, ...props }, ref) => {
    const sizes = {
      xs: 'h-6 w-6 text-xs',
      sm: 'h-8 w-8 text-xs',
      md: 'h-10 w-10 text-sm',
      lg: 'h-12 w-12 text-base',
      xl: 'h-16 w-16 text-lg',
    };

    const statusColors: Record<string, string> = {
      online: 'bg-emerald-500',
      offline: 'bg-gray-400',
      busy: 'bg-rose-500',
      away: 'bg-amber-500',
      available: 'bg-emerald-500',
    };

    const colors = [
      '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b',
      '#f43f5e', '#06b6d4', '#6366f1', '#ec4899',
    ];
    const colorIndex = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;

    return (
      <div className="relative inline-flex" ref={ref} {...props}>
        <div
          className={cn(
            'rounded-full flex items-center justify-center font-semibold overflow-hidden ring-2',
            sizes[size],
            className
          )}
          style={{
            backgroundColor: colors[colorIndex],
            color: '#ffffff',
            '--tw-ring-color': 'var(--ring-color)',
          } as React.CSSProperties}
        >
          {src ? (
            <img src={src} alt={name} className="h-full w-full object-cover" />
          ) : (
            getInitials(name)
          )}
        </div>
        {status && (
          <span
            className={cn(
              'absolute bottom-0 right-0 rounded-full ring-2',
              statusColors[status],
              size === 'xs' || size === 'sm' ? 'h-2 w-2' : 'h-3 w-3'
            )}
            style={{ '--tw-ring-color': 'var(--ring-color)' } as React.CSSProperties}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
export { Avatar };
