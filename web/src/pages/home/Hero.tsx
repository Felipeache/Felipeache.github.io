import type { Content } from './content';
import { Flag } from '../../layout/Flag';
import { Greeting } from './Greeting';

export function Hero({ t }: { t: Content }) {
  return (
    <section id="top" className="hero is-ready">
      <div className="wrap">
        <div className="hero-top">
          <div className="hero-text">
            {/* A new language starts the greeting over. */}
            <Greeting key={t.hero.greeting} text={t.hero.greeting} />
            <p className="intro" id="intro">{t.hero.intro}</p>
            <p className="life" id="life">{t.hero.life}</p>
            <p className="hero-langs" id="hero-langs">
              <span className="hero-langs-label">{t.languages.speak}</span>
              {t.languages.items.map(item => (
                <span key={item.code} className="hero-lang">
                  <Flag code={item.code} />
                  <span>{item.name}</span>
                  <span className="hero-lang-level">{'· ' + (item.cefr || item.level.toLowerCase())}</span>
                </span>
              ))}
            </p>
            <p className="role" id="role">{t.hero.role}</p>
            <p className="hero-certs" id="hero-certs">
              <span className="hero-certs-label">{t.hero.certifiedLabel}</span>
              {t.hero.certs.map(name => (
                <span key={name} className="hero-lang">
                  <span className="hero-tick" aria-hidden="true">✓</span>
                  <span>{name}</span>
                </span>
              ))}
            </p>
          </div>
          <img className="avatar" src="assets/photo.jpg" width="168" height="168" alt="Portrait of Luis Felipe Henao" />
        </div>
      </div>
    </section>
  );
}
