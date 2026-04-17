import React from 'react';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { cn } from '../../lib/cn';

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  status?: 'online' | 'offline' | 'busy' | 'away';
}

const sizeStyles: Record<string, string> = {
  xs: 'w-6 h-6 text-[9px]',
  sm: 'w-8 h-8 text-[10px]',
  md: 'w-10 h-10 text-xs',
  lg: 'w-12 h-12 text-sm',
  xl: 'w-16 h-16 text-base',
};

const statusColors: Record<string, string> = {
  online: 'bg-success',
  offline: 'bg-muted',
  busy: 'bg-danger',
  away: 'bg-warning',
};

export function Avatar({ src, alt, fallback, size = 'md', className, status }: AvatarProps) {
  return (
    <div className="relative inline-flex">
      <AvatarPrimitive.Root className={cn(
        'inline-flex items-center justify-center rounded-full overflow-hidden flex-shrink-0',
        sizeStyles[size],
        className
      )}>
        <AvatarPrimitive.Image src={src} alt={alt} className="w-full h-full object-cover" />
        <AvatarPrimitive.Fallback className="w-full h-full flex items-center justify-center bg-primary text-white font-semibold">
          {fallback}
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>
      {/* {status && (
        <span
          className={cn('absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-surface', statusColors[status])}
        />
      )} */}
    </div>
  );
}
