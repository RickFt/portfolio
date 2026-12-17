import { Link, useParams } from "react-router-dom"
import { Motif } from "../components/Motif"
import { projectBySlug, ui } from "../content"
import { useI18n } from "../i18n"
import { useTitle } from "../useTitle"
import { NotFound } from "./NotFound"

export function ProjectPage() {
  const { lang } = useI18n()
  const copy = ui[lang]
  const { slug } = useParams()
  const project = projectBySlug(slug)
  useTitle(
    project ? `${project.name[lang]} · ${profileName()}` : `${copy.notFoundTitle} · ${profileName()}`,
    project ? project.summary[lang] : undefined,
  )

  if (!project) return <NotFound />

  return (
    <article className="case">
      <div className="container narrow">
        <Link className="back" to="/#projets">
          {copy.backProjects}
        </Link>
        <header className="case-hero">
          <div>
            <p className="kicker">
              {project.index} · {project.kicker[lang]}
            </p>
            <h1>{project.name[lang]}</h1>
            <p className="meta">
              {project.role[lang]} · {project.period[lang]}
            </p>
            <p className="deck">{project.lede[lang]}</p>
            {project.url ? (
              <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                {project.urlLabel[lang]}
                <span className="sr-only"> ({copy.newTab})</span>
              </a>
            ) : null}
          </div>
          <Motif name={project.motif} />
        </header>

        {project.blocks?.map((block) => (
          <section key={block.heading.fr} className="theory-block">
            <h2>{block.heading[lang]}</h2>
            <p>{block.body[lang]}</p>
          </section>
        ))}

        <h2>{copy.didTitle}</h2>
        <ul className="points">
          {project.did[lang].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="context">{project.context[lang]}</p>
        <p className="note">{project.privacy[lang]}</p>
      </div>
    </article>
  )
}

function profileName() {
  return "Ricky Fingoue Tanko"
}
