import { ArrowUpRight } from "lucide-react";
import { Container } from "../../components/ui/Container";
import { SectionHeader } from "../../components/ui/SectionHeader";
import type { EngineeringNote } from "../../data/types";

interface NotesProps {
  notes: EngineeringNote[];
}

/**
 * Conditionally rendered section for real open-source PRs, ADRs, and write-ups.
 * Returns null when empty so the page never displays hollow placeholder widgets.
 */
export function Notes({ notes }: NotesProps) {
  if (notes.length === 0) return null;

  return (
    <section
      id="notes"
      aria-labelledby="notes-heading"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <Container>
        <SectionHeader
          index="04"
          label="Open Source & Writing"
          title="Contributions & System Notes"
          headingId="notes-heading"
        />

        <ul className="divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface">
          {notes.map((note) => (
            <li key={note.id}>
              <a
                href={note.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-surface-2 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-ink-muted">
                    <span className="text-accent">{note.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{note.date}</span>
                  </div>
                  <h3 className="text-base font-medium text-ink-primary">{note.title}</h3>
                  <p className="text-sm text-ink-secondary">{note.summary}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
