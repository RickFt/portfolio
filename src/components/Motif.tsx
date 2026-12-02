import type { MotifName } from "../content"

export function Motif({ name }: { name: MotifName }) {
  if (name === "sea") return <Sea />
  if (name === "index") return <IndexCard />
  return <Voice />
}

function Sea() {
  return (
    <svg className="motif" viewBox="0 0 240 150" aria-hidden="true">
      <rect width="240" height="150" fill="#10243a" />
      <g stroke="#1d3c5c" strokeWidth="1">
        <path d="M0 30 H240 M0 60 H240 M0 90 H240 M0 120 H240" />
        <path d="M40 0 V150 M80 0 V150 M120 0 V150 M160 0 V150 M200 0 V150" />
      </g>
      <path
        d="M0 112 C40 96 70 124 110 108 C150 92 180 120 240 100"
        fill="none"
        stroke="#d7e4ee"
        strokeWidth="1.4"
      />
      <circle cx="72" cy="58" r="3.2" fill="#f3ecdf" />
      <circle cx="128" cy="46" r="2.4" fill="#f3ecdf" />
      <circle cx="166" cy="70" r="2.6" fill="#e0a07a" />
      <circle cx="104" cy="78" r="1.8" fill="#f3ecdf" />
      <circle cx="188" cy="52" r="1.7" fill="#f3ecdf" />
    </svg>
  )
}

function IndexCard() {
  return (
    <svg className="motif" viewBox="0 0 240 150" aria-hidden="true">
      <rect width="240" height="150" fill="#f7f2e9" />
      <rect x="0.5" y="0.5" width="239" height="149" fill="none" stroke="#d9d0c2" />
      <path d="M28 36 H150" stroke="#17483a" strokeWidth="2" />
      <path d="M28 58 H196" stroke="#c9bfb0" strokeWidth="1.4" />
      <path d="M28 74 H176" stroke="#c9bfb0" strokeWidth="1.4" />
      <path d="M28 90 H188" stroke="#c9bfb0" strokeWidth="1.4" />
      <path d="M28 106 H160" stroke="#c9bfb0" strokeWidth="1.4" />
      <path d="M28 122 H132" stroke="#e0a07a" strokeWidth="1.6" />
    </svg>
  )
}

function Voice() {
  const bars = [28, 46, 70, 54, 88, 62, 96, 74, 58, 84, 48, 36]
  return (
    <svg className="motif" viewBox="0 0 240 150" aria-hidden="true">
      <rect width="240" height="150" fill="#2a211c" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={22 + index * 17}
          y={118 - height}
          width="8"
          height={height}
          fill={index === 6 ? "#e0a07a" : "#f3ecdf"}
        />
      ))}
    </svg>
  )
}
