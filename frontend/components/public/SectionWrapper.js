import { cn } from '@/lib/utils/cn';
import { Container } from '@/components/ui/Container';

export function SectionWrapper({
  id,
  title,
  subtitle,
  eyebrow,
  children,
  className,
  containerClassName,
  headerClassName,
  variant = 'default',
  align = 'left',
  glow = false,
  wide = false,
}) {
  const variants = {
    default: 'bg-background',
    muted: 'bg-muted/40',
    accent: 'bg-accent/30',
    dark: 'gradient-hero text-primary-foreground',
  };

  const isCentered = align === 'center';

  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-heading` : undefined}
      className={cn('relative overflow-hidden py-20 sm:py-24 lg:py-28', variants[variant], className)}
    >
      {glow && (
        <>
          <div
            className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent-500/8 blur-3xl"
            aria-hidden="true"
          />
        </>
      )}

      {variant === 'dark' && (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08),transparent_55%)]"
          aria-hidden="true"
        />
      )}

      <Container className={cn('relative', containerClassName)}>
        {(eyebrow || title || subtitle) && (
          <header
            className={cn(
              'mb-14 lg:mb-16',
              isCentered ? 'mx-auto max-w-3xl text-center' : wide ? 'max-w-4xl' : 'max-w-2xl',
              headerClassName,
            )}
          >
            {eyebrow && (
              <p
                className={cn(
                  'text-eyebrow mb-4',
                  variant === 'dark' ? 'text-primary-foreground/70' : 'text-primary',
                )}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                id={`${id}-heading`}
                className={cn(
                  'font-display text-3xl font-normal tracking-tight sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]',
                  variant === 'dark' ? 'text-primary-foreground' : 'text-foreground',
                )}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={cn(
                  'mt-5 text-lg leading-relaxed sm:text-xl',
                  variant === 'dark' ? 'text-primary-foreground/80' : 'text-muted-foreground',
                )}
              >
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
