/**
 * Zero-JS SVG fallback for the Hero distributed topology centerpiece.
 * Renders immediately for fast LCP and stays active on mobile, reduced-motion,
 * or whenever WebGL is unavailable or loses context.
 */
export function StaticFallback() {
  const nodes = [
    { id: "a", x: 96, y: 120, r: 5, accent: false },
    { id: "b", x: 186, y: 74, r: 6, accent: false },
    { id: "c", x: 205, y: 180, r: 8, accent: true },
    { id: "d", x: 304, y: 108, r: 5.5, accent: false },
    { id: "e", x: 322, y: 222, r: 6, accent: false },
    { id: "f", x: 128, y: 248, r: 5, accent: false },
    { id: "g", x: 248, y: 284, r: 5, accent: false },
    { id: "h", x: 378, y: 168, r: 6.5, accent: false },
  ];

  const links: [string, string][] = [
    ["a", "b"],
    ["a", "c"],
    ["a", "f"],
    ["b", "c"],
    ["b", "d"],
    ["c", "d"],
    ["c", "e"],
    ["c", "f"],
    ["f", "g"],
    ["g", "e"],
    ["d", "h"],
    ["e", "h"],
    ["c", "h"],
  ];

  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 440 340"
        className="h-full max-h-[380px] w-full max-w-[440px]"
        fill="none"
      >
        <defs>
          <radialGradient id="topology-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(224,159,62,0.16)" />
            <stop offset="70%" stopColor="rgba(224,159,62,0.03)" />
            <stop offset="100%" stopColor="rgba(11,13,16,0)" />
          </radialGradient>
        </defs>

        <circle cx="220" cy="176" r="150" fill="url(#topology-glow)" />
        <circle
          cx="220"
          cy="176"
          r="112"
          stroke="#232A35"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle cx="220" cy="176" r="158" stroke="#232A35" strokeWidth="0.75" />

        {links.map(([fromId, toId]) => {
          const from = byId.get(fromId);
          const to = byId.get(toId);
          if (!from || !to) return null;
          const touchesAccent = from.accent || to.accent;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={touchesAccent ? "rgba(224, 159, 62, 0.42)" : "#333D4C"}
              strokeWidth={touchesAccent ? 1.25 : 1}
            />
          );
        })}

        {nodes.map((node) => (
          <g key={node.id}>
            {node.accent && (
              <circle
                cx={node.x}
                cy={node.y}
                r={18}
                stroke="rgba(224, 159, 62, 0.35)"
                strokeWidth="1"
              />
            )}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.accent ? "#E09F3E" : "#171C24"}
              stroke={node.accent ? "#E09F3E" : "#9BA5B4"}
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
