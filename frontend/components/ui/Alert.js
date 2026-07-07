import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { alertVariants } from './_shared/variants';

const ICONS = {
  default: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  destructive: AlertCircle,
};

export function Alert({
  variant = 'default',
  title,
  children,
  className,
  icon: IconProp,
  ...props
}) {
  const Icon = IconProp || ICONS[variant] || Info;

  return (
    <div
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      <div className="flex gap-3">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div className="space-y-1">
          {title && <p className="font-medium leading-none tracking-tight">{title}</p>}
          {children && <div className="text-muted-foreground [&_p]:leading-relaxed">{children}</div>}
        </div>
      </div>
    </div>
  );
}
