import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { Layout } from '../../layout/Layout';
import { Reveal } from '../../layout/Reveal';
import { projects, type Slug } from './content';
import { Download } from './Download';
import { Section } from './Section';
import { Stats } from './Stats';

export function ProjectPage({ slug }: { slug: Slug }) {
  const site = useSiteSettings();
  const t = projects[slug][site.lang];
  useDocumentMeta(site.ready, site.lang, t.meta);

  // The app's page shows its screenshot beside the introduction and puts the feature list first.
  const isApp = Boolean(t.download);
  const sections = isApp ? [...t.sections].sort((a, b) => Number(!!b.items) - Number(!!a.items)) : t.sections;

  const intro = (
    <>
      <span className="tag" id="note">{t.note}</span>
      <h1 id="title">{t.title}</h1>
      <p className="lead" id="lead">{t.lead}</p>
    </>
  );

  return (
    <Layout site={site} page="project" footer={t.footer}>
      <section className="detail">
        <div className="wrap">
          <a className="back" id="back" href="/#work">{t.back}</a>
          {t.download && t.screenshot ? (
            <div className="intro">
              <div className="intro-text">
                {intro}
                <ul className="badges" id="badges">{t.badges?.map(badge => <li key={badge}>{badge}</li>)}</ul>
                <Download text={t.download} />
              </div>
              <figure className="shot">
                <img id="shot" src="/assets/pdf-toolkit-home.png" width="270" height="600" alt={t.screenshot.alt} />
                <figcaption id="shot-caption">{t.screenshot.caption}</figcaption>
              </figure>
            </div>
          ) : intro}
          <div id="sections" className={isApp ? 'has-intro' : undefined}>
            {sections.map((section, i) => <Section key={i} section={section} listClassName={isApp ? 'features' : undefined} />)}
          </div>
          <div id="impact">
            {t.impact && (
              <Reveal className="impact">
                <h2>{t.impact.heading}</h2>
                {t.impact.stat && <Stats stats={[t.impact.stat]} />}
                <p>{t.impact.text}</p>
              </Reveal>
            )}
          </div>
          <p className="note" id="private-note">{t.privateNote}</p>
        </div>
      </section>
    </Layout>
  );
}
