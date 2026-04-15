import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

const Skeleton = ({ className, variant = 'rect' }: SkeletonProps) => {
  const variants = {
    text: 'rounded h-4',
    rect: 'rounded-lg',
    circle: 'rounded-full',
  };

  return <div className={cn('skeleton', variants[variant], className)} />;
};

export { Skeleton };
