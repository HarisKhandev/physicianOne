'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Container } from '@/components/ui/Container';

export function PublicHeader({ site, doctor }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const heroMode = isHome && !isScrolled;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = site.navigation ?? [];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        isScrolled
          ? 'border-b border-border-subtle bg-background/90 shadow-sm backdrop-blur-xl'
          : heroMode
            ? 'bg-transparent'
            : 'bg-background/80 backdrop-blur-md',
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link href="/" className="group flex flex-col">
            <span
              className={cn(
                'font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-primary',
                heroMode && !mobileOpen ? 'text-primary-foreground' : 'text-foreground',
              )}
            >
              {site.brandName}
            </span>
            <span
              className={cn(
                'hidden text-xs sm:block',
                heroMode && !mobileOpen ? 'text-primary-foreground/65' : 'text-muted-foreground',
              )}
            >
              {doctor.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-nav transition-colors',
                  heroMode
                    ? 'text-primary-foreground/75 hover:bg-primary-foreground/10 hover:text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={doctor.hero.primaryCta.href}
              className={cn(
                'inline-flex h-10 items-center justify-center rounded-full px-6 text-button shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                heroMode
                  ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:shadow-luxury'
                  : 'bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-glow',
              )}
            >
              {doctor.hero.primaryCta.label}
            </Link>
          </div>

          <button
            type="button"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden',
              heroMode && !mobileOpen
                ? 'border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground'
                : 'border-border bg-background text-foreground',
            )}
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background/98 backdrop-blur-xl lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3.5 text-base font-medium text-foreground hover:bg-muted"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={doctor.hero.primaryCta.href}
              className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground shadow-sm"
              onClick={() => setMobileOpen(false)}
            >
              {doctor.hero.primaryCta.label}
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
