import { useEffect, useState } from 'react';
import { cvHref, LANG_NAMES, LANGS } from '../lib/language';
import type { SiteSettings } from '../hooks/useSiteSettings';
import { Flag } from './Flag';
import { strings } from './strings';

const Sun = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

/** Which page the header is on; its link is highlighted. */
export type Page = 'home' | 'project' | 'training' | 'other';

interface Props {
  site: SiteSettings;
  page: Page;
}

export function Header({ site, page }: Props) {
  const { lang, theme, multilingual, changeLanguage, toggleTheme } = site;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 4);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const t = strings[lang];
  const themeLabel = theme === 'dark' ? t.toLight : t.toDark;
  // On the home page its own sections are plain anchors; elsewhere they lead back to it.
  const home = page === 'home' ? '' : '/';

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="wrap">
        <a className="brand" href={`${home}#top`}>LFH</a>
        <nav className="main-nav" id="nav" aria-label="Main">
          <a href={`${home}#work`} aria-current={page === 'project' ? 'true' : undefined}>{t.nav.work}</a>
          <a href="/training.html" aria-current={page === 'training' ? 'page' : undefined}>{t.nav.training}</a>
          <a href={`${home}#contact`}>{t.nav.contact}</a>
          <a href={cvHref(lang)} download>{t.nav.cv}</a>
        </nav>
        {multilingual && (
          <div className="lang" id="lang" role="group" aria-label="Language">
            {LANGS.map(code => (
              <button key={code} type="button" aria-label={LANG_NAMES[code]} title={LANG_NAMES[code]}
                aria-pressed={code === lang} onClick={() => changeLanguage(code)}>
                <Flag code={code} />
              </button>
            ))}
          </div>
        )}
        <button type="button" className="theme-toggle" id="theme-toggle" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  );
}
