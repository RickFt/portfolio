import type { ReactNode } from "react"
import { Link, useParams } from "react-router-dom"
import { ui, workBySlug, type CourseBit } from "../content"
import { useI18n, type Lang } from "../i18n"
import { Formula } from "../math"
import { useTitle } from "../useTitle"
import { NotFound } from "./NotFound"

export function TheoryPage() {
  const { lang } = useI18n()
  const copy = ui[lang]
  const { slug } = useParams()
  const work = workBySlug(slug)
  useTitle(
    work
      ? `${work.title[lang]} · Ricky Fingoue Tanko`
      : `${copy.notFoundTitle} · Ricky Fingoue Tanko`,
    work ? work.summary[lang] : undefined,
  )

  if (!work) return <NotFound />

  return (
    <article className="case">
      <div className="container narrow">
        <Link className="back" to="/#travaux">
          {copy.backWorks}
        </Link>
        <header className="theory-hero">
          <p className="kicker">
            {work.index} · {work.kicker[lang]} · {work.status[lang]}
          </p>
          <h1>{work.title[lang]}</h1>
          {work.course ? null : (
            <>
              <Formula className="formula formula-lg" source={work.formula} display />
              <p className="deck">{work.lede[lang]}</p>
              {work.links?.length ? (
                <p className="work-links">
                  {work.links.map((link, i) => (
                    <span key={link.href}>
                      {i > 0 ? " · " : null}
                      <a className="text-link" href={link.href} target="_blank" rel="noreferrer">
                        {link.label[lang]}
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </>
          )}
        </header>

        {work.course ? (
          <div className="course">
            {work.course.map((section) => (
              <section key={section.heading.fr} className="theory-block">
                <h2>{section.heading[lang]}</h2>
                {section.bits.map((bit, index) => (
                  <CourseBitView key={`${section.heading.fr}-${index}`} bit={bit} lang={lang} />
                ))}
              </section>
            ))}
          </div>
        ) : null}

        {work.course
          ? null
          : work.blocks?.map((block) => (
              <section key={block.heading.fr} className="theory-block">
                <h2>{block.heading[lang]}</h2>
                <p>{block.body[lang]}</p>
              </section>
            ))}

        {work.course ? null : work.stats ? (
          <ul className="stat-row">
            {work.stats.map((stat) => (
              <li key={stat.value}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label[lang]}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {work.course || !work.proof ? null : (
          <ol className="proof">
            {work.proof.map((step) => (
              <li key={step.math}>
                <span className="proof-label">{step.label[lang]}</span>
                <Formula className="math" source={step.math} display />
              </li>
            ))}
          </ol>
        )}

        {work.course || !work.note ? null : <p className="note">{work.note[lang]}</p>}
        {work.course || !work.close ? null : <p className="context">{work.close[lang]}</p>}
      </div>
    </article>
  )
}

function CourseBitView({ bit, lang }: { bit: CourseBit; lang: Lang }) {
  if (bit.t === "p") return <p>{bit[lang]}</p>
  if (bit.t === "math") return <Formula className="calc" source={bit[lang]} display />
  if (bit.id === "pair") return <PairFigure lang={lang} />
  if (bit.id === "pants") return <PantsFigure lang={lang} />
  if (bit.id === "star") return <OneFigure caption={lang === "fr" ? "Famille 1" : "Family 1"}><Star /></OneFigure>
  if (bit.id === "bridges") return <BridgeRow lang={lang} />
  return (
    <OneFigure
      caption={
        lang === "fr"
          ? "Famille 3 · la lettre A · m = 3 orifices, P = 1 pont, 3 trons"
          : "Family 3 · the letter A · m = 3 orifices, P = 1 bridge, 3 trons"
      }
    >
      <Loop />
    </OneFigure>
  )
}

function OneFigure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="figures">
      <div className="figure-row figure-one">{children}</div>
      <figcaption>
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}

function PairFigure({ lang }: { lang: Lang }) {
  const no = lang === "fr" ? "croisement refusé" : "crossing refused"
  const yes = lang === "fr" ? "liaison acceptée" : "link accepted"
  return (
    <figure className="figures">
      <div className="figure-row">
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <line x1="30" y1="20" x2="130" y2="90" />
          <line x1="130" y1="20" x2="30" y2="90" />
          <text x="58" y="16">×</text>
        </svg>
        <svg viewBox="0 0 160 110" aria-hidden="true">
          <line x1="80" y1="18" x2="36" y2="92" />
          <line x1="80" y1="18" x2="124" y2="92" />
          <circle cx="80" cy="18" r="4.5" />
          <circle cx="36" cy="92" r="4.5" />
          <circle cx="124" cy="92" r="4.5" />
        </svg>
      </div>
      <figcaption>
        <span>{no}</span>
        <span>{yes}</span>
      </figcaption>
    </figure>
  )
}

function PantsFigure({ lang }: { lang: Lang }) {
  return (
    <OneFigure caption={lang === "fr" ? "T₁ = {O₁, O₂},  T₂ = {O₁, O₃}" : "T₁ = {O₁, O₂},  T₂ = {O₁, O₃}"}>
      <svg viewBox="0 0 160 120" aria-hidden="true">
        <line x1="80" y1="22" x2="36" y2="98" />
        <line x1="80" y1="22" x2="124" y2="98" />
        <Node x={80} y={22} label="O1" />
        <Node x={36} y={98} label="O2" labelDx={-22} labelDy={-4} />
        <Node x={124} y={98} label="O3" />
      </svg>
    </OneFigure>
  )
}

function BridgeRow({ lang }: { lang: Lang }) {
  const captions =
    lang === "fr"
      ? ["2 trons · un pont", "4 trons · un pont", "3 trons · un pont"]
      : ["2 trons · one bridge", "4 trons · one bridge", "3 trons · one bridge"]
  const senses =
    lang === "fr"
      ? ["les deux vers le bas", "sens opposés", "les deux vers le haut", "pont inversé"]
      : ["both downward", "opposite senses", "both upward", "bridge reversed"]
  return (
    <figure className="figures">
      <div className="figure-row">
        <FluxH id="h2" left={1} right={1} />
        <FluxH id="h4" left={2} right={2} />
        <FluxH id="h3" left={2} right={1} />
      </div>
      <figcaption>
        {captions.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </figcaption>
      <div className="figure-row sense-row">
        <FluxH id="s1" left={1} right={1} leftDown rightDown />
        <FluxH id="s2" left={1} right={1} leftDown={false} rightDown />
        <FluxH id="s3" left={1} right={1} leftDown={false} rightDown={false} />
        <FluxH id="s4" left={1} right={1} leftDown rightDown={false} bridgeBack />
      </div>
      <figcaption>
        {senses.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </figcaption>
    </figure>
  )
}

function FluxH({
  id,
  left,
  right,
  leftDown = true,
  rightDown = true,
  bridgeBack = false,
}: {
  id: string
  left: number
  right: number
  leftDown?: boolean
  rightDown?: boolean
  bridgeBack?: boolean
}) {
  const green = `${id}-g`
  const red = `${id}-r`
  const leftXs = left === 1 ? [48] : [24, 52]
  const rightXs = right === 1 ? [112] : [108, 136]
  const bridgeX1 = bridgeBack ? rightXs[0] : leftXs[leftXs.length - 1]
  const bridgeX2 = bridgeBack ? leftXs[leftXs.length - 1] : rightXs[0]
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <ArrowDefs green={green} red={red} />
      {leftXs.map((x) => (
        <Post key={`l${x}`} x={x} down={leftDown} marker={`url(#${green})`} tone="flux-green" />
      ))}
      {rightXs.map((x) => (
        <Post key={`r${x}`} x={x} down={rightDown} marker={`url(#${red})`} tone="flux-red" />
      ))}
      <line className="bridge" markerEnd={`url(#${red})`} x1={bridgeX1} y1={60} x2={bridgeX2} y2={60} />
    </svg>
  )
}

function Post({
  x,
  down,
  marker,
  tone,
}: {
  x: number
  down: boolean
  marker: string
  tone: string
}) {
  return (
    <line
      className={tone}
      markerEnd={marker}
      x1={x}
      y1={down ? 16 : 104}
      x2={x}
      y2={down ? 104 : 16}
    />
  )
}

function ArrowDefs({ green, red }: { green: string; red: string }) {
  return (
    <defs>
      <marker id={green} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#1f6a52" />
      </marker>
      <marker id={red} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="#8a4630" />
      </marker>
    </defs>
  )
}

function Star() {
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <line x1="80" y1="58" x2="80" y2="18" />
      <line x1="80" y1="58" x2="28" y2="40" />
      <line x1="80" y1="58" x2="24" y2="92" />
      <line x1="80" y1="58" x2="136" y2="92" />
      <line x1="80" y1="58" x2="132" y2="36" />
      <Node x={80} y={58} label="O1" labelDx={-10} labelDy={18} />
      <Node x={80} y={18} label="O2" />
      <Node x={28} y={40} label="O3" />
      <Node x={24} y={92} label="O4" />
      <Node x={136} y={92} label="O5" />
      <Node x={132} y={36} label="O6" />
    </svg>
  )
}

function Loop() {
  return (
    <svg viewBox="0 0 180 150" aria-hidden="true">
      <ArrowDefs green="a-g" red="a-r" />
      <line className="flux-green" markerEnd="url(#a-g)" x1="90" y1="18" x2="38" y2="132" />
      <line className="flux-red" markerEnd="url(#a-r)" x1="90" y1="18" x2="142" y2="132" />
      <line className="bridge" x1="58" y1="78" x2="122" y2="78" />
      <Node x={90} y={18} label="O" labelDx={8} labelDy={-2} />
      <Node x={38} y={132} label="O" labelDx={-16} labelDy={4} />
      <Node x={142} y={132} label="O" labelDx={8} labelDy={4} />
    </svg>
  )
}

function Node({
  x,
  y,
  label,
  labelDx = 7,
  labelDy = -6,
}: {
  x: number
  y: number
  label?: string
  labelDx?: number
  labelDy?: number
}) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.5" />
      {label ? (
        <text x={x + labelDx} y={y + labelDy}>
          {label}
        </text>
      ) : null}
    </g>
  )
}
