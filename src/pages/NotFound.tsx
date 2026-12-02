import { Link } from "react-router-dom"
import { ui } from "../content"
import { useI18n } from "../i18n"
import { useTitle } from "../useTitle"

export function NotFound() {
  const { lang } = useI18n()
  const copy = ui[lang]
  useTitle(`${copy.notFoundTitle} · Ricky Fingoue Tanko`)

  return (
    <section className="section">
      <div className="container narrow">
        <p className="kicker">404</p>
        <h1>{copy.notFound}</h1>
        <p>
          <Link className="text-link" to="/">
            {copy.backHome}
          </Link>
        </p>
      </div>
    </section>
  )
}
