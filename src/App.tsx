import { useRef } from 'react'
import Dungeon from './Dungeon'
import { links, type Lang } from './content'
import { useLanguage } from './useLanguage'
import botRoutes from './assets/bot-routes.png'

const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'es', label: 'ES', name: 'Español' },
]

function Tech({ items }: { items: string[] }) {
  return <p className="tech">{items.join(', ')}</p>
}

export default function App() {
  const { lang, choose, t } = useLanguage()
  const heroText = useRef<HTMLDivElement>(null)
  const { vagante, inbox, inventory } = t.projects

  return (
    <>
      <a className="skip" href="#projects">{t.skip}</a>

      <header className="hero" id="top">
        <Dungeon avoid={heroText} />
        <div className="bar" data-keepout>
          <a className="home" href="#top">Albano Galiana</a>
          <nav>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="langs" role="group" aria-label={t.language}>
            {LANGS.map((l) => (
              <button key={l.id} type="button" lang={l.id} aria-label={l.name} aria-pressed={lang === l.id} onClick={() => choose(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div className="intro" ref={heroText}>
          <h1>Albano Galiana</h1>
          <p className="role">{t.hero.role}</p>
          <p>{t.hero.intro}</p>
          <div className="actions">
            <a className="button" href="#projects">{t.hero.projects}</a>
            <a className="button quiet" href="#contact">{t.hero.contact}</a>
          </div>
          <p className="hint">{t.hero.hint}</p>
        </div>
      </header>

      <main>
        <section className="band" id="projects">
          <h2>{t.projects.title}</h2>
          <article className="feature">
            <figure>
              <div className="map"><img src={botRoutes} alt={vagante.alt} width="765" height="717" /></div>
              <figcaption>{vagante.caption}</figcaption>
            </figure>
            <div>
              <h3>{vagante.title}</h3>
              <p className="context">{vagante.context}</p>
              <p>{vagante.body}</p>
              <Tech items={vagante.tech} />
            </div>
          </article>

          <div className="pair">
            <article>
              <div className="board" aria-hidden="true">
                {inbox.columns.map((name, i) => (
                  <div key={i}>
                    <span>{name}</span>
                    {Array.from({ length: [3, 2, 1][i] }, (_, n) => (
                      <i key={n} className={i === 1 && n === 0 ? 'on' : undefined} />
                    ))}
                  </div>
                ))}
              </div>
              <p className="note">{t.projects.illustration}</p>
              <h3>{inbox.title}</h3>
              <p className="context">{inbox.context}</p>
              <p>{inbox.body}</p>
              <Tech items={inbox.tech} />
            </article>
            <article>
              <div className="flow" aria-hidden="true">
                {inventory.flow.map((name, i) => <span key={i}>{name}</span>)}
              </div>
              <p className="note">{t.projects.illustration}</p>
              <h3>{inventory.title}</h3>
              <p className="context">{inventory.context}</p>
              <p>{inventory.body}</p>
              <Tech items={inventory.tech} />
            </article>
          </div>
        </section>

        <section className="band raised" id="experience">
          <h2>{t.experience.title}</h2>
          <ol className="jobs">
            {t.experience.jobs.map((job) => (
              <li key={job.dates}>
                <p className="dates">{job.dates}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="context">{job.place}</p>
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="band" id="skills">
          <h2>{t.skills.title}</h2>
          <dl className="skills">
            {t.skills.groups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band raised" id="education">
          <h2>{t.about.title}</h2>
          <div className="about">
            {t.about.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p className="context">{item.detail}</p>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="band contact" id="contact">
        <h2>{t.contact.title}</h2>
        <p>{t.contact.body}</p>
        <div className="reach">
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">{t.contact.linkedin}</a>
        </div>
      </footer>
    </>
  )
}
