import { cn } from '@/lib/utils/cn';
import { badgeVariants } from './_shared/variants';

export function Badge({ className, variant = 'default', children, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
}
