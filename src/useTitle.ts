import { useEffect } from "react"

const SITE = "https://ricky-fingoue-tanko.vercel.app"

function ensureMeta(selector: string, attribute: string, name: string) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  return element
}

export function useTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    const url = `${SITE}${window.location.pathname}`

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement("link")
      canonical.setAttribute("rel", "canonical")
      document.head.appendChild(canonical)
    }
    canonical.setAttribute("href", url)

    ensureMeta('meta[property="og:title"]', "property", "og:title").setAttribute("content", title)
    ensureMeta('meta[property="og:url"]', "property", "og:url").setAttribute("content", url)
    ensureMeta('meta[name="twitter:title"]', "name", "twitter:title").setAttribute("content", title)
    ensureMeta('meta[property="og:image"]', "property", "og:image").setAttribute(
      "content",
      `${SITE}/og.png`,
    )
    ensureMeta('meta[name="twitter:image"]', "name", "twitter:image").setAttribute(
      "content",
      `${SITE}/og.png`,
    )

    if (description) {
      ensureMeta('meta[name="description"]', "name", "description").setAttribute(
        "content",
        description,
      )
      ensureMeta('meta[property="og:description"]', "property", "og:description").setAttribute(
        "content",
        description,
      )
      ensureMeta('meta[name="twitter:description"]', "name", "twitter:description").setAttribute(
        "content",
        description,
      )
    }
  }, [title, description])
}
