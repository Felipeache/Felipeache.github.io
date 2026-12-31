import { useEffect, useLayoutEffect, useState } from 'react';
import { Contact } from './components/Contact';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowIWork } from './components/HowIWork';
import { WorkList } from './components/WorkList';
import { content, type Lang } from './content';
import { track } from './lib/analytics';
import { pickLanguage, storeLanguage } from './lib/language';
import { reducedMotion } from './lib/motion';
import { applyTheme, currentTheme, type Theme } from './lib/theme';

// The pre-rendered HTML is English and dark; the visitor's own choice is applied before painting.
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [swapping, setSwapping] = useState(false);
  const [ready, setReady] = useState(false);
  const t = content[lang];

  useClientLayoutEffect(() => {
    setLang(pickLanguage());
    setTheme(currentTheme());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    storeLanguage(lang);
  }, [ready, lang, t]);

  // Sections fade in as they are scrolled to.
  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      entry.target.classList.add('in');
    }), { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // The seasonal script edits the page itself, so it starts only after React has rendered.
  useEffect(() => {
    if (!ready || document.getElementById('christmas-script')) return;
    const script = document.createElement('script');
    script.id = 'christmas-script';
    script.src = '/assets/christmas.js';
    document.body.appendChild(script);
  }, [ready]);

  const changeLanguage = (next: Lang) => {
    track('click/lang-' + next);
    if (reducedMotion()) return setLang(next);
    setSwapping(true);
    window.setTimeout(() => {
      setLang(next);
      requestAnimationFrame(() => setSwapping(false));
    }, 160);
  };

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setTheme(next);
    track('click/theme-' + next);
  };

  return (
    <>
      <a className="skip-link" id="skip-link" href="#main">{t.skip}</a>
      <Header t={t} lang={lang} theme={theme} onLanguage={changeLanguage} onTheme={toggleTheme} />
      <main id="main" tabIndex={-1} className={swapping ? 'is-swapping' : undefined}>
        <Hero t={t} />
        <WorkList t={t} />
        <HowIWork t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <footer>
        <div className="wrap" id="footer" suppressHydrationWarning>{`${t.footer} © ${new Date().getFullYear()}`}</div>
      </footer>
    </>
  );
}
