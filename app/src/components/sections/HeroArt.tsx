const NODES = [
  { id: 'i-family', label: 'Patients & Families', x: '50%', y: '12%', r: 46 },
  { id: 'i-steth', label: 'GPs & Geriatricians', x: '82%', y: '36%', r: 40 },
  { id: 'i-home', label: 'Nursing Homes', x: '72%', y: '74%', r: 40 },
  { id: 'i-team', label: 'Nurses & OTs', x: '28%', y: '74%', r: 40 },
  { id: 'i-layers', label: 'Care Platform', x: '18%', y: '36%', r: 40 },
];

export function HeroArt() {
  return (
    <svg
      viewBox="0 0 320 320"
      aria-hidden="true"
      className="w-full max-w-[420px] mx-auto"
      style={{ filter: 'drop-shadow(0 20px 60px rgb(32 19 113/.4))' }}
    >
      {/* Sunburst rays */}
      <use href="#i-rays" x="60" y="60" width="200" height="200" opacity="0.3" color="white" />

      {/* Connection lines */}
      {NODES.map((n, i) => {
        const cx = 160, cy = 160;
        const nx = parseFloat(n.x) / 100 * 320;
        const ny = parseFloat(n.y) / 100 * 320;
        return (
          <line key={i} x1={cx} y1={cy} x2={nx} y2={ny}
            stroke="rgba(178,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 5" />
        );
      })}

      {/* Centre hub */}
      <circle cx="160" cy="160" r="38" fill="rgba(178,255,255,0.15)" stroke="rgba(178,255,255,0.4)" strokeWidth="1.5" />
      <text x="160" y="155" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Dementia</text>
      <text x="160" y="168" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Diagnostics</text>

      {/* Orbital nodes */}
      {NODES.map((n, i) => {
        const nx = parseFloat(n.x) / 100 * 320;
        const ny = parseFloat(n.y) / 100 * 320;
        return (
          <g key={i}>
            <circle cx={nx} cy={ny} r={n.r} fill="rgba(32,19,113,0.7)" stroke="rgba(178,255,255,0.35)" strokeWidth="1.5" />
            <svg x={nx - 11} y={ny - 11} width="22" height="22" style={{ color: 'rgba(178,255,255,0.9)' }} aria-hidden="true">
              <use href={`#${n.id}`} />
            </svg>
            <text x={nx} y={ny + n.r + 11} textAnchor="middle" fill="rgba(178,255,255,0.7)" fontSize="8.5" fontWeight="500">
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
