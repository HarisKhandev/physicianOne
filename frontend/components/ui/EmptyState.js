import { cn } from '@/lib/utils/cn';
import { Button } from './Button';

export function EmptyState({
  icon: Icon,
  title = 'No data yet',
  description,
  action,
  actionLabel,
  onAction,
  className,
  children,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-gradient-to-b from-muted/30 to-transparent px-8 py-14 text-center',
        className,
      )}
      role="status"
    >
      {Icon && (
        <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary shadow-sm">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
      )}
      <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
      )}
      {children}
      {(action || (actionLabel && onAction)) && (
        <div className="mt-8">{action ?? <Button onClick={onAction}>{actionLabel}</Button>}</div>
      )}
    </div>
  );
}
