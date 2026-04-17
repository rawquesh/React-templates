import React from 'react';
import { cn } from '../../lib/cn';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

export function Skeleton({ className, width, height }: SkeletonProps) {
  return (
    <div className={cn('skeleton rounded-lg', className)} style={{ width, height }} />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-surface border border-default rounded-2xl p-5 space-y-3">
      <div className="flex gap-3">
        <Skeleton width={48} height={48} className="rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="bg-surface border border-default rounded-2xl p-5 space-y-2">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-8 w-28" />
      <Skeleton className="h-3 w-16" />
    </div>
  );
}
