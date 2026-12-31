import { Reveal } from '../../layout/Reveal';
import { cvHref, type Lang } from '../../lib/language';
import type { Content } from './content';

const LINKS = [
  ['LinkedIn', 'https://www.linkedin.com/in/lf-henao/'],
  ['GitHub', 'https://github.com/felipe-henao'],
  ['Strava', 'https://www.strava.com/athletes/77285776'],
];

export function Contact({ t, lang }: { t: Content; lang: Lang }) {
  return (
    <section id="contact" className="contact-band">
      <Reveal className="wrap">
        <h2 id="contact-title">{t.contact.title}</h2>
        <a className="contact-mail" href="mailto:felipe@henao.me">felipe@henao.me</a>
        <div className="links">
          {LINKS.map(([name, href]) => (
            <a key={name} className="plain" href={href} target="_blank" rel="noopener">{name}</a>
          ))}
          <a className="btn" id="cv-contact" href={cvHref(lang)} download>{t.contact.cv}</a>
        </div>
      </Reveal>
    </section>
  );
}
