import { cn } from '@/lib/utils/cn';

export function Timeline({ items = [], className }) {
  return (
    <ol className={cn('relative space-y-0', className)} aria-label="Timeline">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <li key={item.id ?? index} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                className="absolute left-[11px] top-6 h-[calc(100%-1.5rem)] w-px bg-border"
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                'relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2',
                item.status === 'complete' && 'border-primary bg-primary text-primary-foreground',
                item.status === 'current' && 'border-primary bg-background text-primary',
                item.status === 'upcoming' && 'border-border bg-muted text-muted-foreground',
                !item.status && 'border-primary bg-primary/10 text-primary',
              )}
              aria-hidden="true"
            >
              {item.icon ? (
                <item.icon className="h-3 w-3" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-current" />
              )}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                {item.time && (
                  <time className="text-xs text-muted-foreground" dateTime={item.dateTime}>
                    {item.time}
                  </time>
                )}
              </div>
              {item.description && (
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              )}
              {item.content}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
