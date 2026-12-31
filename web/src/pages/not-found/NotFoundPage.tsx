import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { Layout } from '../../layout/Layout';
import { content } from './content';
import { useLostGame } from './useLostGame';

// GitHub Pages shows this page at any missing address, so every link here starts at the root.
export function NotFoundPage() {
  const site = useSiteSettings();
  const t = content[site.lang];
  useDocumentMeta(site.ready, site.lang, { title: t.title, description: '' });
  const canvas = useLostGame(t, site.theme);

  return (
    <Layout site={site} page="other" footer={t.footer}>
      <section className="detail lost">
        <div className="wrap">
          <p className="code">404</p>
          <h1 id="heading">{t.heading}</h1>
          <p className="lead" id="lead">{t.lead}</p>
          <canvas id="game" ref={canvas} tabIndex={0} role="application" aria-label={`${t.canvas}. ${t.hint}`} />
          <p className="hint" id="hint">{t.hint}</p>
          <div className="links">
            <a className="btn" id="home" href="/">{t.home}</a>
            <a className="plain" id="app" href="/projects/pdf-toolkit.html">{t.app}</a>
          </div>
          <noscript><p><a href="/">Back to home</a></p></noscript>
        </div>
      </section>
    </Layout>
  );
}
