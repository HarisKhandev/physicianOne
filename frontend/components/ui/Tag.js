import { cn } from '@/lib/utils/cn';
import { badgeVariants } from './_shared/variants';

export function Tag({ children, variant = 'outline', className, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
}
