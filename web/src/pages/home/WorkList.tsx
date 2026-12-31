import { Reveal } from '../../layout/Reveal';
import type { Content } from './content';
import { WorkIcon } from './WorkIcon';

export function WorkList({ t }: { t: Content }) {
  return (
    <section id="work" className="band">
      <Reveal className="wrap">
        <h2 id="work-title">{t.work.title}</h2>
        <p className="meta" id="work-note">{t.work.note}</p>
        <div id="work-list">
          {t.work.items.map(item => (
            <article key={item.href} className="row-card work-card">
              {item.image
                ? <img className="work-shot" src={item.image} alt="" loading="lazy" />
                : <WorkIcon href={item.href} />}
              <div className="work-body">
                <span className="tag">{t.work[item.kind]}</span>
                <h3>{item.title}</h3>
                <p className="meta">{item.text}</p>
                {item.stack && (
                  <div className="chips">{item.stack.map(name => <span key={name} className="tag">{name}</span>)}</div>
                )}
                <a className="mini-link" href={item.href}>
                  {item.link + ' →'}<span className="sr-only">{': ' + item.title}</span>
                </a>
              </div>
              {item.metric && <p className="metric">{item.metric}</p>}
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
