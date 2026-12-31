import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { Layout } from '../../layout/Layout';
import { content } from './content';
import { Dashboard } from './Dashboard';
import type { MetroData } from './types';

export function MetroPage({ data }: { data?: MetroData }) {
  const site = useSiteSettings();
  const t = content[site.lang];
  useDocumentMeta(site.ready, site.lang, t.meta);
  const hasData = Boolean(data?.lines?.length);

  return (
    <Layout site={site} page="other" footer={t.footer}>
      <section className="detail">
        <div className="wrap">
          <a className="back" id="back" href="/#top">{t.back}</a>
          <span className="tag" id="note">{t.note}</span>
          <h1 id="title">{t.title}</h1>
          <p className="lead" id="lead">{t.lead}</p>
          {hasData ? <Dashboard data={data!} text={t} /> : <p className="note" id="empty">{t.labels.empty}</p>}
          <p className="note" id="credit">
            {t.credit}
            {hasData && data!.history_start && ` ${t.labels.historyFrom}: ${data!.history_start}.`}
          </p>
        </div>
      </section>
    </Layout>
  );
}
