import { lazy, Suspense, useEffect, useState, type MouseEvent } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { profile, ui } from "../content"
import { useI18n } from "../i18n"

const PathScene = lazy(() =>
  import("./PathScene").then((module) => ({ default: module.PathScene })),
)

function scrollToHash(hash: string, behavior: ScrollBehavior = "smooth") {
  const id = decodeURIComponent(hash.replace(/^#/, ""))
  if (!id) return false
  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior, block: "start" })
  return true
}

export function Layout() {
  const { lang, setLang } = useI18n()
  const copy = ui[lang]
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    if (location.hash) {
      // Wait a frame so the home sections exist after route changes.
      requestAnimationFrame(() => {
        if (!scrollToHash(location.hash, "auto")) {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" })
        }
      })
      return
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [location.pathname, location.hash])

  const onSectionNav = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false)
    const hashIndex = href.indexOf("#")
    if (hashIndex === -1) return
    const hash = href.slice(hashIndex)
    // Same hash again: React Router does not re-fire, so force scroll.
    if (location.pathname === "/" && location.hash === hash) {
      event.preventDefault()
      scrollToHash(hash, "smooth")
    }
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    const body = document.body
    const html = document.documentElement
    const nav = document.getElementById("navigation")

    if (!open) {
      html.classList.remove("nav-open")
      body.classList.remove("nav-open")
      return
    }

    html.classList.add("nav-open")
    body.classList.add("nav-open")

    const blockBackgroundScroll = (event: Event) => {
      const target = event.target as Node | null
      if (target && nav?.contains(target)) return
      event.preventDefault()
    }

    document.addEventListener("wheel", blockBackgroundScroll, { passive: false })
    document.addEventListener("touchmove", blockBackgroundScroll, { passive: false })

    return () => {
      html.classList.remove("nav-open")
      body.classList.remove("nav-open")
      document.removeEventListener("wheel", blockBackgroundScroll)
      document.removeEventListener("touchmove", blockBackgroundScroll)
    }
  }, [open])

  useEffect(() => {
    const description = copy.description
    const set = (selector: string, attribute: string, name: string) => {
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement("meta")
        el.setAttribute(attribute, name)
        document.head.appendChild(el)
      }
      el.setAttribute("content", description)
    }
    set('meta[name="description"]', "name", "description")
    set('meta[property="og:description"]', "property", "og:description")
    set('meta[name="twitter:description"]', "name", "twitter:description")
  }, [copy.description])

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]")
    if (motion.matches) {
      nodes.forEach((node) => node.classList.add("is-in"))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in")
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.18 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <>
      <Suspense fallback={null}>
        <PathScene ride={location.pathname === "/" && !open} />
      </Suspense>
      <div className="path-veil" aria-hidden="true" />
      <a className="skip" href="#contenu">
        {copy.skip}
      </a>
      <header className="site-header">
        <div className="container header-bar">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              RF
            </span>
            <span className="brand-name">{profile.name}</span>
          </Link>
          <nav className="nav nav-inline" aria-label={copy.navLabel}>
            {copy.nav.map((link) => (
              <Link key={link.href} to={link.href} onClick={onSectionNav(link.href)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="lang" role="group" aria-label={copy.langLabel}>
              <button
                type="button"
                aria-pressed={lang === "fr"}
                onClick={() => setLang("fr")}
              >
                FR
              </button>
              <button
                type="button"
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? copy.close : copy.menu}
            </button>
          </div>
        </div>
      </header>
      <nav
        id="navigation"
        className={open ? "nav-sheet is-open" : "nav-sheet"}
        aria-label={copy.navLabel}
        hidden={!open}
      >
        {copy.nav.map((link) => (
          <Link key={link.href} to={link.href} onClick={onSectionNav(link.href)}>
            {link.label}
          </Link>
        ))}
      </nav>
      <main id="contenu" key={location.pathname} className="page-enter">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <p className="footer-name">{profile.name}</p>
          <p>{copy.footer}</p>
          <p className="footer-meta">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span aria-hidden="true"> · </span>
            <a href={profile.cv} download="CV_Ricky_Fingoue_Tanko.pdf">
              {copy.cvLabel}
            </a>
            <span aria-hidden="true"> · </span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <span className="sr-only"> ({copy.newTab})</span>
            </a>
            <span aria-hidden="true"> · </span>
            <Link to="/mentions-legales">{copy.legalLink}</Link>
          </p>
        </div>
      </footer>
    </>
  )
}
