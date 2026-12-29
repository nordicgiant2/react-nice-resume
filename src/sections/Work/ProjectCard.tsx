import { ArrowUpRight } from "lucide-react";
import { ArchitectureDiagram } from "../../components/diagram/ArchitectureDiagram";
import type { CaseStudy } from "../../data/types";

interface ProjectCardProps {
  study: CaseStudy;
  onSelect: (slug: string, triggerEl: HTMLButtonElement | null) => void;
}

export function ProjectCard({ study, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-lg border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-2 text-ink-muted">
          <span className="text-accent tabular-nums">{study.index}</span>
          <span aria-hidden="true">/</span>
          <span className="truncate">{study.domain}</span>
        </div>
        {study.isPlaceholder && (
          <span className="shrink-0 rounded border border-dashed border-accent/50 bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
            Template
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink-primary sm:text-xl">
        {study.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{study.summary}</p>

      <div className="mt-5">
        <ArchitectureDiagram
          nodes={study.nodes}
          edges={study.edges}
          preview
          label={`${study.title} architecture preview`}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {study.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-border-subtle bg-surface-2 px-2 py-1 font-mono text-[11px] text-ink-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={(event) => onSelect(study.slug, event.currentTarget)}
          className="inline-flex w-full items-center justify-between rounded-md border border-border-strong bg-surface-2 px-4 py-2.5 font-mono text-xs text-ink-primary transition-colors group-hover:border-accent/70 hover:bg-accent-soft hover:text-accent"
        >
          <span>Inspect architecture</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
