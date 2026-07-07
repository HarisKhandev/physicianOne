import { cn } from '@/lib/utils/cn';

export function Label({ className, children, htmlFor, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('block text-sm font-medium text-foreground', className)}
      {...props}
    >
      {children}
    </label>
  );
}
