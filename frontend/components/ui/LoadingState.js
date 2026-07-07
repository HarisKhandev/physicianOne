import { cn } from '@/lib/utils/cn';
import { Skeleton } from './Skeleton';

export function LoadingState({
  title = 'Loading',
  description,
  className,
  rows = 3,
  showSkeleton = true,
}) {
  return (
    <div
      className={cn('space-y-4 rounded-xl border border-border bg-card p-6', className)}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      {showSkeleton && (
        <div className="space-y-3" aria-hidden="true">
          {Array.from({ length: rows }).map((_, i) => (
            <Skeleton key={i} className={cn('h-4', i === rows - 1 ? 'w-2/3' : 'w-full')} />
          ))}
        </div>
      )}
      <span className="sr-only">{title}</span>
    </div>
  );
}
