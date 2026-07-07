import { cn } from '@/lib/utils/cn';

export function AuthHeader({ title, subtitle, badge, align = 'center', className }) {
  return (
    <div
      className={cn(
        'mb-6 space-y-2',
        align === 'left' ? 'text-left' : 'text-center',
        className,
      )}
    >
      {badge && (
        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
          {badge}
        </span>
      )}
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
