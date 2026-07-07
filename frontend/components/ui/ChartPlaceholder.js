import { cn } from '@/lib/utils/cn';

/**
 * Charts placeholder — swap with Recharts/Chart.js in feature phases.
 * Foundation provides layout shell only.
 */
export function ChartPlaceholder({
  title = 'Chart',
  description = 'Chart component will render here in a future phase.',
  height = 280,
  className,
}) {
  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br from-muted/40 to-muted/10',
        className,
      )}
      style={{ minHeight: height }}
      role="img"
      aria-label={`${title} placeholder`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center gap-3 p-8 text-center">
        <svg
          className="h-14 w-14 text-primary/40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 13h4l3-8 4 16 3-8h4"
          />
        </svg>
        <p className="font-display text-sm font-semibold text-foreground">{title}</p>
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
