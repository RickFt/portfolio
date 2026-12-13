import { Link } from "react-router-dom"
import { legal, ui } from "../content"
import { useI18n } from "../i18n"
import { useTitle } from "../useTitle"

export function LegalPage() {
  const { lang } = useI18n()
  const copy = ui[lang]
  const page = legal[lang]
  useTitle(`${copy.legalTitle} · Ricky Fingoue Tanko`)

  return (
    <article className="case">
      <div className="container narrow">
        <Link className="back" to="/">
          {copy.backHome}
        </Link>
        <header className="theory-hero">
          <p className="kicker">{page.kicker}</p>
          <h1>{copy.legalTitle}</h1>
          <p className="deck">{page.intro}</p>
        </header>
        {page.sections.map((section) => (
          <section key={section.heading} className="theory-block legal-block">
            <h2>{section.heading}</h2>
            <p className="legal-body">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  )
}
