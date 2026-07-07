import { cn } from '@/lib/utils/cn';

export function Skeleton({ className, ...props }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn('rounded-xl skeleton-shimmer', className)}
      {...props}
    />
  );
}

export function SkeletonText({ lines = 3, className }) {
  return (
    <div className={cn('space-y-2', className)} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn('h-4', i === lines - 1 ? 'w-3/4' : 'w-full')}
        />
      ))}
      <span className="sr-only">Loading content</span>
    </div>
  );
}
