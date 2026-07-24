const GROUND = 178;

// Each variant is a small set of massing volumes described only by
// x / width / height — height is resolved against a shared ground
// line at render time so nothing ever floats or sinks oddly.
const VARIANTS = [
  [{ x: 30, w: 160, h: 70 }, { x: 55, w: 110, h: 115 }, { x: 95, w: 60, h: 150 }],
  [{ x: 30, w: 90, h: 80 }, { x: 120, w: 90, h: 140 }],
  [{ x: 20, w: 220, h: 36 }, { x: 50, w: 80, h: 70 }, { x: 150, w: 80, h: 100 }],
  [{ x: 40, w: 50, h: 130 }, { x: 100, w: 50, h: 90 }, { x: 160, w: 50, h: 150 }],
];

const ProjectArt = ({ type = "cover", seed = 0, accent = "#cfa355", className = "" }) => {
  const variant = VARIANTS[((seed % VARIANTS.length) + VARIANTS.length) % VARIANTS.length];

  if (type === "siteplan") {
    return (
      <svg viewBox="0 0 280 200" className={className} preserveAspectRatio="xMidYMid meet">
        <rect width="280" height="200" fill="#0c0c0a" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 20} y1={0} x2={i * 20} y2={200} stroke="#ffffff" strokeOpacity="0.06" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 20} x2={280} y2={i * 20} stroke="#ffffff" strokeOpacity="0.06" />
        ))}
        {variant.map((r, i) => (
          <rect key={i} x={r.x} y={GROUND - r.h * 0.4} width={r.w} height={r.h * 0.4} fill="none" stroke={accent} strokeWidth="1.5" />
        ))}
        <circle cx="240" cy="170" r="3" fill={accent} />
        <text x="18" y="22" fill={accent} fontSize="11" letterSpacing="2">N ↑</text>
      </svg>
    );
  }

  if (type === "section") {
    return (
      <svg viewBox="0 0 280 200" className={className}>
        <rect width="280" height="200" fill="#0c0c0a" />
        <line x1="0" y1={GROUND} x2="280" y2={GROUND} stroke={accent} strokeWidth="1" />
        {variant.map((r, i) => (
          <rect key={i} x={r.x} y={GROUND - r.h} width={r.w} height={r.h} fill="none" stroke={accent} strokeWidth="1.25" />
        ))}
        {Array.from({ length: 28 }).map((_, i) => (
          <line key={i} x1={i * 10} y1={GROUND} x2={i * 10 - 8} y2={GROUND + 18} stroke={accent} strokeOpacity="0.4" strokeWidth="0.75" />
        ))}
      </svg>
    );
  }

  if (type === "elevation") {
    return (
      <svg viewBox="0 0 280 200" className={className}>
        <rect width="280" height="200" fill="#0c0c0a" />
        <rect x="40" y="34" width="200" height="144" fill="none" stroke={accent} strokeWidth="1.5" />
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 7 }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={50 + col * 26}
              y={44 + row * 24}
              width="16"
              height="14"
              fill="none"
              stroke={accent}
              strokeOpacity="0.6"
              strokeWidth="0.75"
            />
          ))
        )}
        <line x1="120" y1="178" x2="120" y2="148" stroke={accent} strokeWidth="1.5" />
        <line x1="100" y1="178" x2="140" y2="178" stroke={accent} strokeWidth="1.5" />
      </svg>
    );
  }

  // "cover" / default — simple grounded massing silhouette
  return (
    <svg viewBox="0 0 280 200" className={className}>
      <rect width="280" height="200" fill="#0c0c0a" />
      <line x1="0" y1={GROUND} x2="280" y2={GROUND} stroke={accent} strokeOpacity="0.5" strokeWidth="1" />
      {variant.map((r, i) => (
        <rect key={i} x={r.x} y={GROUND - r.h} width={r.w} height={r.h} fill="#161410" stroke={accent} strokeWidth="1.25" />
      ))}
    </svg>
  );
};

export default ProjectArt;
