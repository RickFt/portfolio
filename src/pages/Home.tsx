import { Link } from "react-router-dom"
import { missions, profile, projects, prototypes, ui, works } from "../content"
import { useI18n } from "../i18n"
import { Formula } from "../math"
import { useTitle } from "../useTitle"

export function Home() {
  const { lang } = useI18n()
  const copy = ui[lang]
  useTitle(copy.title, copy.description)

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="kicker">{copy.heroKicker}</p>
            <h1>
              {copy.heroTitle.split(" ").map((word, index) => (
                <span
                  className="hero-word"
                  key={`${word}-${index}`}
                  style={{ animationDelay: `${index * 0.07}s` }}
                >
                  {word}
                </span>
              ))}
            </h1>
            <p className="deck">{copy.heroDeck}</p>
            <p className="stack">{copy.stack}</p>
          </div>
          <aside className="plate">
            <p className="kicker">{copy.plateKicker}</p>
            <Formula className="plate-formula" source="\operatorname{Card}(T)=n-1+P" />
            <p className="plate-caption">{copy.plateCaption}</p>
            <Link className="text-link" to="/travaux/flux">
              {copy.plateLink}
            </Link>
            <ul className="facts">
              {copy.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section id="projets" className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">{copy.productsKicker}</p>
            <h2>{copy.productsTitle}</h2>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                className="project-link"
                data-reveal
                style={{ animationDelay: `${index * 0.08}s` }}
                to={`/projets/${project.slug}`}
              >
                <span className="project-index">{project.index}</span>
                <span className="project-copy">
                  <span className="project-kicker">{project.kicker[lang]}</span>
                  <span className="project-name">{project.name[lang]}</span>
                  <span className="project-summary">{project.summary[lang]}</span>
                </span>
                <span className="project-signal">{project.signal[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="travaux" className="section section-works">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">{copy.worksKicker}</p>
            <h2>{copy.worksTitle}</h2>
            <p className="section-intro">{copy.worksIntro}</p>
          </div>
          <div className="work-grid">
            {works.map((work, index) => (
              <Link
                key={work.slug}
                className="work-card"
                data-reveal
                style={{ animationDelay: `${index * 0.06}s` }}
                to={`/travaux/${work.slug}`}
              >
                <span className="project-kicker">
                  {work.index} · {work.status[lang]}
                </span>
                <Formula className="formula" source={work.formula} />
                <span className="project-name">{work.title[lang]}</span>
                <span className="project-summary">{work.summary[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="missions" className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">{copy.missionsKicker}</p>
            <h2>{copy.missionsTitle}</h2>
          </div>
          <div className="mission-list">
            {missions.map((mission, index) => (
              <article
                key={mission.id}
                className="mission"
                data-reveal
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div>
                  <p className="kicker">{mission.org}</p>
                  <p className="meta">{mission.meta[lang]}</p>
                </div>
                <div>
                  <h3>{mission.title[lang]}</h3>
                  <p>{mission.lede[lang]}</p>
                  <ul className="points">
                    {mission.points[lang].map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {mission.aside ? (
                    <aside className="aside">
                      <h4>{mission.aside.title[lang]}</h4>
                      <p>{mission.aside.text[lang]}</p>
                    </aside>
                  ) : null}
                  {mission.note ? <p className="note">{mission.note[lang]}</p> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="parcours" className="section section-path">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="kicker">{copy.pathKicker}</p>
            <h2>{copy.pathTitle}</h2>
            <p className="section-intro">{copy.pathIntro}</p>
          </div>
          <ul className="proto-grid">
            {prototypes.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.line[lang]}</p>
                {item.url && item.urlLabel ? (
                  <p>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {item.urlLabel[lang]}
                      <span className="sr-only"> ({copy.newTab})</span>
                    </a>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
          <article className="personal">
            <p className="kicker">{copy.personalKicker}</p>
            <h3>{copy.personalTitle}</h3>
            <p>{copy.personalBody}</p>
          </article>
          <div className="earlier">
            <h3>{copy.earlierTitle}</h3>
            {copy.earlier.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section section-contact">
        <div className="container contact-grid" data-reveal>
          <div>
            <p className="kicker">{copy.contactKicker}</p>
            <h2>{copy.contactTitle}</h2>
            <p>{copy.contactBody}</p>
          </div>
          <ul className="contact-list">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.cv} download="CV_Ricky_Fingoue_Tanko.pdf">
                {copy.cvLabel}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            </li>
            <li>
              <a href="https://calendly.com/ja-tankonono/30min" target="_blank" rel="noreferrer">
                {lang === "fr" ? "Prendre un créneau (30 min)" : "Book a 30-minute chat"}
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            </li>
            <li>
              <a href="https://github.com/RickFt/pitch-coach" target="_blank" rel="noreferrer">
                Pitch Coach (GitHub)
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            </li>
            <li>
              <a href="https://www.glaucoai.com" target="_blank" rel="noreferrer">
                glaucoai.com
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            </li>
            <li>
              <a href="https://altozia.com" target="_blank" rel="noreferrer">
                altozia.com
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            </li>
            <li>{profile.location}</li>
          </ul>
        </div>
      </section>
    </>
  )
}
