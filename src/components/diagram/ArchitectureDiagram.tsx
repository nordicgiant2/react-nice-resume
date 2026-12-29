import { useState } from "react";
import type { ArchEdge, ArchNode, ArchNodeKind } from "../../data/types";

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  /** Non-interactive compact schematic rendered inside ProjectCard */
  preview?: boolean;
  label?: string;
}

const KIND_ACCENT: Record<ArchNodeKind, string> = {
  client: "var(--text-secondary)",
  gateway: "var(--accent-primary)",
  service: "var(--text-primary)",
  database: "var(--signal-ok)",
  cache: "var(--accent-primary)",
  queue: "var(--signal-async)",
  ai: "var(--accent-primary)",
};

const EDGE_COLOR: Record<ArchEdge["kind"], string> = {
  sync: "var(--text-muted)",
  async: "var(--signal-async)",
  data: "var(--signal-ok)",
};

const VIEW_W = 680;
const VIEW_H = 260;

function toSvgCoords(node: ArchNode) {
  return {
    cx: 60 + (node.x / 100) * (VIEW_W - 120),
    cy: 42 + (node.y / 100) * (VIEW_H - 84),
  };
}

export function ArchitectureDiagram({
  nodes,
  edges,
  preview = false,
  label = "System architecture diagram",
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const selectedNode = nodeMap.get(selectedId) ?? nodes[0];

  const boxW = preview ? 86 : 114;
  const boxH = preview ? 38 : 48;

  return (
    <div className={preview ? "" : "space-y-4"}>
      <div
        className={`relative overflow-hidden rounded-md border border-border-subtle ${
          preview ? "bg-canvas/70" : "bg-canvas"
        }`}
      >
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className={`block w-full ${preview ? "h-32 sm:h-36" : "h-auto max-h-[300px]"}`}
          role={preview ? "img" : "group"}
          aria-label={label}
        >
          <defs>
            <pattern
              id={preview ? "diag-dots-sm" : "diag-dots-lg"}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="0.8" fill="rgba(51, 61, 76, 0.55)" />
            </pattern>
            <marker
              id={preview ? "arrow-sm" : "arrow-lg"}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#838E9E" />
            </marker>
          </defs>

          <rect
            width={VIEW_W}
            height={VIEW_H}
            fill={`url(#${preview ? "diag-dots-sm" : "diag-dots-lg"})`}
          />

          {/* Connections */}
          {edges.map((edge) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const start = toSvgCoords(from);
            const end = toSvgCoords(to);
            const midX = (start.cx + end.cx) / 2;
            const midY = (start.cy + end.cy) / 2;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={start.cx}
                  y1={start.cy}
                  x2={end.cx}
                  y2={end.cy}
                  stroke={EDGE_COLOR[edge.kind]}
                  strokeWidth={preview ? 1.25 : 1.5}
                  strokeDasharray={edge.kind === "async" ? "4 4" : undefined}
                  strokeOpacity={0.75}
                  markerEnd={`url(#${preview ? "arrow-sm" : "arrow-lg"})`}
                />
                {!preview && edge.label && (
                  <g transform={`translate(${midX}, ${midY - 8})`}>
                    <rect
                      x={-26}
                      y={-9}
                      width={52}
                      height={15}
                      rx={3}
                      fill="#0B0D10"
                      stroke="#232A35"
                      strokeWidth={0.75}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      y={-1.5}
                      fill="#9BA5B4"
                      fontSize={9}
                      fontFamily="var(--font-mono)"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const { cx, cy } = toSvgCoords(node);
            const isSelected = !preview && selectedNode?.id === node.id;
            const accent = KIND_ACCENT[node.kind];

            if (preview) {
              return (
                <g key={node.id} transform={`translate(${cx - boxW / 2}, ${cy - boxH / 2})`}>
                  <rect
                    width={boxW}
                    height={boxH}
                    rx={5}
                    fill="#11151B"
                    stroke="#333D4C"
                    strokeWidth={1}
                  />
                  <circle cx={10} cy={boxH / 2} r={2.8} fill={accent} />
                  <text
                    x={19}
                    y={boxH / 2 + 1}
                    dominantBaseline="central"
                    fill="#EDF1F5"
                    fontSize={9.5}
                    fontWeight={500}
                    fontFamily="var(--font-mono)"
                  >
                    {node.label}
                  </text>
                </g>
              );
            }

            return (
              <g
                key={node.id}
                transform={`translate(${cx - boxW / 2}, ${cy - boxH / 2})`}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Inspect ${node.label} (${node.sublabel})`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  width={boxW}
                  height={boxH}
                  rx={6}
                  fill={isSelected ? "#171C24" : "#11151B"}
                  stroke={isSelected ? "#E09F3E" : "#333D4C"}
                  strokeWidth={isSelected ? 1.75 : 1}
                />
                <circle cx={12} cy={17} r={3} fill={accent} />
                <text
                  x={21}
                  y={17.5}
                  dominantBaseline="central"
                  fill="#EDF1F5"
                  fontSize={10.5}
                  fontWeight={600}
                  fontFamily="var(--font-display)"
                >
                  {node.label}
                </text>
                <text
                  x={12}
                  y={35}
                  dominantBaseline="central"
                  fill="#9BA5B4"
                  fontSize={9.2}
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive inspector panel inside Case Study Drawer */}
      {!preview && selectedNode && (
        <div
          className="grid gap-4 rounded-md border border-border-subtle bg-surface-2 p-4 sm:grid-cols-3"
          aria-live="polite"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Selected Node
            </p>
            <p className="mt-1 text-sm font-semibold text-ink-primary">{selectedNode.label}</p>
            <p className="font-mono text-xs text-accent">{selectedNode.protocol}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Responsibility
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              {selectedNode.responsibility}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Failure / Recovery
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              {selectedNode.failureMode}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
