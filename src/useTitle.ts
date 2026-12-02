import { useEffect } from "react"

const SITE = "https://ricky-fingoue-tanko.vercel.app"

function meta(selector: string, attribute: string, name: string) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  return element
}

export function useTitle(title: string) {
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
    meta('meta[property="og:title"]', "property", "og:title").setAttribute("content", title)
    meta('meta[property="og:url"]', "property", "og:url").setAttribute("content", url)
  }, [title])
}
