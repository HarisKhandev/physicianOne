import { cn } from '@/lib/utils/cn';

/**
 * Responsive wrapper — handles breakpoint-based layout shells.
 * Foundation structure only; no feature routing.
 */
export function ResponsiveWrapper({
  children,
  className,
  mobileClassName,
  desktopClassName,
  breakpoint = 'lg',
}) {
  return (
    <div
      className={cn(
        'w-full',
        mobileClassName,
        breakpoint === 'sm' && 'sm:block',
        breakpoint === 'md' && 'md:block',
        breakpoint === 'lg' && 'lg:block',
        breakpoint === 'xl' && 'xl:block',
        desktopClassName,
        className,
      )}
    >
      {children}
    </div>
  );
}
