import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

export function AuthFooter({ className, children }) {
  return (
    <div className={cn('mt-6 text-center text-sm text-muted-foreground', className)}>
      {children}
    </div>
  );
}

export function AuthLink({ href, children }) {
  return (
    <Link href={href} className="font-medium text-primary hover:underline">
      {children}
    </Link>
  );
}
