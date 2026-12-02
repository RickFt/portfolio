import katex from "katex"
import "katex/dist/katex.min.css"

const sub: Record<string, string> = {
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  "₄": "4",
  "₅": "5",
  "₆": "6",
  "₇": "7",
  "₈": "8",
  "₉": "9",
  "₊": "+",
  "₋": "-",
  "ₖ": "k",
  "ₙ": "n",
  "ₘ": "m",
  "ₜ": "t",
  "ᵢ": "i",
}

const sup: Record<string, string> = {
  "²": "2",
  "³": "3",
  "⁴": "4",
  "ⁿ": "n",
}

/** Accept either real LaTeX or the notebook unicode style used in drafts. */
export function toTex(input: string): string {
  let s = input.trim()
  if (!s) return s

  // Already LaTeX (macros present, not just a lone backslash escape).
  if (/\\[a-zA-Z]+/.test(s)) {
    return s
      .replaceAll("−", "-")
      .replaceAll("×", "\\times")
      .replaceAll("·", "\\cdot")
      .replaceAll("…", "\\ldots")
  }

  s = s.replaceAll("−", "-").replaceAll("–", "-")

  s = s.replace(/Σ_\{\s*([^}]+)\s*\}\^\{\s*([^}]+)\s*\}/g, (_m, a, b) => `\\sum_{${a}}^{${b}}`)
  s = s.replace(/Σ_([A-Za-z0-9]+)\^([A-Za-z0-9]+)/g, "\\sum_{$1}^{$2}")
  s = s.replace(/Σ/g, "\\sum")

  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ₖₙₘₜᵢ]+/g, (run) => `_{${[...run].map((c) => sub[c] ?? c).join("")}}`)
  s = s.replace(/([A-Za-z0-9)\]])([²³⁴ⁿ]+)/g, (_m, base: string, marks: string) => {
    return `${base}^{${[...marks].map((c) => sup[c] ?? c).join("")}}`
  })

  s = s
    .replaceAll("×", "\\times")
    .replaceAll("·", "\\cdot")
    .replaceAll("…", "\\ldots")
    .replaceAll("→", "\\to")
    .replaceAll("∈", "\\in")
    .replaceAll("≡", "\\equiv")
    .replaceAll("σ", "\\sigma")
    .replaceAll("∘", "\\circ")
    .replaceAll("≥", "\\ge")
    .replaceAll("≤", "\\le")

  s = s.replace(/\bCard\b/g, "\\operatorname{Card}")

  // a / b with grouping on the left
  s = s.replace(/\(([^()]+)\)\s*\/\s*(\d+)\b/g, "\\dfrac{$1}{$2}")
  s = s.replace(/\[([^[\]]+)\]\s*\/\s*(\d+)\b/g, "\\dfrac{$1}{$2}")
  s = s.replace(/(\d+)\s*\/\s*(\d+)\b/g, "\\dfrac{$1}{$2}")

  // Thin space before function-like calls: 8 S(n) → 8\,S(n)
  s = s.replace(/(\d)\s+([A-Za-z]\\?\(|\\operatorname)/g, "$1\\,$2")
  s = s.replace(/(\d)\s+(S\()/g, "$1\\,$2")

  return s
}

export function Formula({
  source,
  display = false,
  className,
}: {
  source: string
  display?: boolean
  className?: string
}) {
  const html = katex.renderToString(toTex(source), {
    throwOnError: false,
    displayMode: display,
    fleqn: display,
    output: "html",
    strict: "ignore",
    trust: false,
  })
  const Tag = display ? "div" : "span"
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
