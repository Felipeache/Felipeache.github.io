import type { ReactNode } from 'react';
import type { SiteSettings } from '../hooks/useSiteSettings';
import { Footer } from './Footer';
import { Header, type Page } from './Header';
import { strings } from './strings';

interface Props {
  site: SiteSettings;
  page: Page;
  footer?: string;
  mainClassName?: string;
  children: ReactNode;
}

/** What every page has: skip link, header, main content and footer. */
export function Layout({ site, page, footer, mainClassName, children }: Props) {
  const className = [mainClassName, site.swapping && 'is-swapping'].filter(Boolean).join(' ');
  return (
    <>
      <a className="skip-link" id="skip-link" href="#main">{strings[site.lang].skip}</a>
      <Header site={site} page={page} />
      <main id="main" tabIndex={-1} className={className || undefined}>{children}</main>
      {footer && <Footer text={footer} />}
    </>
  );
}
