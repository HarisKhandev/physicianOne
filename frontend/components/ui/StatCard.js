import { cn } from '@/lib/utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from './Card';

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendLabel,
  className,
  accent = 'primary',
  ...props
}) {
  const trendPositive = typeof trend === 'number' ? trend >= 0 : null;

  const accentStyles = {
    primary: 'from-primary/15 to-primary/5 text-primary',
    secondary: 'from-secondary-500/20 to-secondary-500/5 text-secondary-600',
    accent: 'from-accent-500/20 to-accent-500/5 text-accent-600',
    success: 'from-success/20 to-success/5 text-success',
    warning: 'from-warning/20 to-warning/5 text-warning',
  };

  return (
    <Card variant="glass" hover="lift" className={cn('relative overflow-hidden', className)} {...props}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        aria-hidden="true"
      />
      <CardHeader className="relative flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {Icon && (
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br shadow-sm',
              accentStyles[accent] || accentStyles.primary,
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </CardHeader>
      <CardContent className="relative">
        <p className="font-display text-3xl font-semibold tracking-tight">{value}</p>
        {(description || trend != null) && (
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            {trend != null && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 font-medium',
                  trendPositive === true && 'bg-success-muted text-success',
                  trendPositive === false && 'bg-error-muted text-destructive',
                )}
              >
                {trendPositive ? '+' : ''}
                {trend}%
              </span>
            )}
            {trendLabel && <span>{trendLabel}</span>}
            {description && !trendLabel && <span>{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
