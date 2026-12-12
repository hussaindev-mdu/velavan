/** Static solar panel accent: used on phones, with reduced motion, without WebGL, and while 3D loads. */
const COLS = 10
const ROWS = 6

export default function PanelStatic() {
  const cells = []
  const w = 300
  const h = 180
  const gap = 3
  const cw = (w - gap * (COLS + 1)) / COLS
  const ch = (h - gap * (ROWS + 1)) / ROWS
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={gap + c * (cw + gap)}
          y={gap + r * (ch + gap)}
          width={cw}
          height={ch}
          rx="1.5"
          fill="url(#cell)"
        />,
      )
    }
  }
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="presentation" focusable="false">
      <defs>
        <radialGradient id="glow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#F2B705" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#F2B705" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F2B705" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D4FB8" />
          <stop offset="100%" stopColor="#0B2A6F" />
        </linearGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="140" rx="200" ry="150" fill="url(#glow)" />
      {/* stand */}
      <path d="M150 238 L170 186 M250 238 L232 176" stroke="#7A8699" strokeWidth="6" strokeLinecap="round" />
      <path d="M128 240 H272" stroke="#7A8699" strokeWidth="6" strokeLinecap="round" />
      <g transform="matrix(0.96 -0.16 0.30 0.72 18 110)">
        <rect x="-6" y="-6" width={w + 12} height={h + 12} rx="6" fill="#C9CED6" />
        <rect x="0" y="0" width={w} height={h} fill="#0A1F55" />
        {cells}
        <rect x="0" y="0" width={w} height={h} fill="url(#sheen)" />
      </g>
    </svg>
  )
}
