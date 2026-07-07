import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Separator } from '@/components/ui/Separator';

export function PublicFooter({ site, contact }) {
  const year = new Date().getFullYear();
  const copyright = (site.footer?.copyright ?? '').replace('{year}', String(year));
  const columns = site.footer?.columns ?? [];

  return (
    <footer className="relative border-t border-border-subtle bg-surface-sunken" aria-label="Site footer">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        aria-hidden="true"
      />
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="group inline-block">
              <span className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {site.brandName}
              </span>
            </Link>
            <p className="mt-2 text-sm font-medium text-primary">Trusted Care. Advanced Medicine.</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.description}
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-primary">
                  {contact.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="hover:text-primary">
                  {contact.email}
                </a>
              </p>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h3 className="text-eyebrow text-foreground">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10 opacity-60" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
          <p>{copyright}</p>
          {site.footer?.disclaimer && (
            <p className="max-w-xl text-xs leading-relaxed opacity-80">{site.footer.disclaimer}</p>
          )}
        </div>
      </Container>
    </footer>
  );
}
