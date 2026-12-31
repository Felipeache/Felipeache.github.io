import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { Layout } from '../../layout/Layout';
import { Contact } from './Contact';
import { content } from './content';
import { Hero } from './Hero';
import { HowIWork } from './HowIWork';
import { WorkList } from './WorkList';

export function HomePage() {
  const site = useSiteSettings();
  const t = content[site.lang];
  useDocumentMeta(site.ready, site.lang, t.meta);

  return (
    <Layout site={site} page="home" footer={t.footer}>
      <Hero t={t} />
      <WorkList t={t} />
      <HowIWork t={t} />
      <Contact t={t} lang={site.lang} />
    </Layout>
  );
}
