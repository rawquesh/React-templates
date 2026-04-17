import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  glass?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({ children, className, hover = false, onClick, glass = false, padding = 'md' }: CardProps) {
  const isInteractive = hover || onClick;

  if (glass) {
    return (
      <div className={cn(
        'bg-glass backdrop-blur-xl border border-(--color-border)/20 rounded-2xl',
        paddingStyles[padding],
        className
      )}>
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-surface border border-default rounded-2xl shadow-sm transition-all duration-150',
        isInteractive ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5' : '',
        paddingStyles[padding],
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps { children: React.ReactNode; className?: string; }
export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={cn('flex items-center justify-between mb-4', className)}>{children}</div>;
}

interface CardTitleProps { children: React.ReactNode; className?: string; }
export function CardTitle({ children, className }: CardTitleProps) {
  return <h3 className={cn('text-sm font-semibold text-primary', className)}>{children}</h3>;
}

