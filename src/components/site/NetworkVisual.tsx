// Abstract diagram for the home hero: the company's five areas of work linked
// to a central shield that echoes the logo's connected check mark.
const CX = 240;
const CY = 215;
const R = 150;

function point(index: number, radius: number) {
  const angle = ((-90 + index * 72) * Math.PI) / 180;
  return { x: CX + radius * Math.cos(angle), y: CY + radius * Math.sin(angle) };
}

export function NetworkVisual({ labels }: { labels: readonly string[] }) {
  const nodes = labels.map((label, index) => ({ label, ...point(index, R), text: point(index, R + 34) }));
  const ring = nodes.map((node) => `${node.x.toFixed(1)},${node.y.toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 480 430" role="img" aria-label={labels.join(", ")} className="h-auto w-full">
      <defs>
        <linearGradient id="shield-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF4B57" />
          <stop offset="1" stopColor="#A3000E" />
        </linearGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--border)" strokeDasharray="2 8" />
      <circle cx={CX} cy={CY} r={86} fill="none" stroke="var(--border)" />
      <polygon points={ring} fill="none" stroke="var(--border)" />
      {nodes.map((node) => (
        <line
          key={`line-${node.label}`}
          x1={CX}
          y1={CY}
          x2={node.x}
          y2={node.y}
          stroke="var(--texte-secondaire)"
          strokeWidth="1"
        />
      ))}
      {nodes.map((node, index) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="13" fill="var(--card)" stroke="var(--texte-secondaire)" />
          <circle
            cx={node.x}
            cy={node.y}
            r="4.5"
            fill="var(--rouge-clair)"
            className="animate-node"
            style={{ animationDelay: `${index * 0.8}s` }}
          />
          <text
            x={node.text.x}
            y={node.text.y + 4}
            textAnchor="middle"
            fontSize="11"
            letterSpacing="1.6"
            fill="var(--muted-foreground)"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {node.label}
          </text>
        </g>
      ))}
      <g transform={`translate(${CX - 50} ${CY - 50})`}>
        <path
          d="M50 5 C62 11 74 14 86 15 V45 C86 69 70 85 50 94 C30 85 14 69 14 45 V15 C26 14 38 11 50 5 Z"
          fill="url(#shield-fill)"
        />
        <path
          d="M31 50 L45 64 L69 37"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="31" cy="50" r="6.5" fill="#FFFFFF" />
        <circle cx="45" cy="64" r="6.5" fill="#FFFFFF" />
        <circle cx="69" cy="37" r="6.5" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
