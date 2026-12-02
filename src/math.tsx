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

export function toTex(input: string): string {
  let s = input.trim()
  if (s.includes("\\")) return s
  s = s.replace(/Σ_\{([^}]+)\}\^\{([^}]+)\}/g, "\\sum_{$1}^{$2}")
  s = s.replace(/Σ/g, "\\sum")
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ₖₙₘₜᵢ]+/g, (run) => `_{${[...run].map((c) => sub[c] ?? c).join("")}}`)
  s = s.replace(/[²³⁴ⁿ]+/g, (run) => `^{${[...run].map((c) => sup[c] ?? c).join("")}}`)
  s = s
    .replaceAll("−", "-")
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
  s = s.replace(/Card/g, "\\operatorname{Card}")
  s = s.replace(/\(\s*(\d+)\s*([+-])\s*(\d+)\s*\)\s*\/\s*(\d+)/g, "\\frac{$1 $2 $3}{$4}")
  s = s.replace(/\(\s*(\d+)\s*\/\s*(\d+)\s*\)/g, "\\frac{$1}{$2}")
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, "\\frac{$1}{$2}")
  s = s.replace(/\[([^[\]]+)\]\s*\/\s*(\d+)/g, "\\frac{$1}{$2}")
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
  })
  const Tag = display ? "div" : "span"
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
