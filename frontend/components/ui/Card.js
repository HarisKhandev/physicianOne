import { cn } from '@/lib/utils/cn';
import { cardVariants } from './_shared/variants';

export function Card({ className, variant, hover, children, ...props }) {
  return (
    <div className={cn(cardVariants({ variant, hover }), className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('flex flex-col gap-1.5 p-6 pb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, as: Component = 'h3', ...props }) {
  return (
    <Component
      className={cn('font-display text-lg font-semibold leading-tight tracking-tight', className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn('text-sm text-muted-foreground', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
}

/** @deprecated Use CardContent — alias for barrel compatibility */
export const CardBody = CardContent;

export function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn('flex items-center p-6 pt-0', className)} {...props}>
      {children}
    </div>
  );
}
