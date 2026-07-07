import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { SkipLink } from './SkipLink';

/**
 * Public marketing site shell — sticky header, main content, footer.
 * Composes Phase 1.2 PublicHeader / PublicFooter.
 */
export function PublicWebsiteLayout({ site, doctor, contact, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SkipLink />
      <PublicHeader site={site} doctor={doctor} />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <PublicFooter site={site} contact={contact} />
    </div>
  );
}
