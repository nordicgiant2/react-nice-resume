import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { ArchitectureDiagram } from "../../components/diagram/ArchitectureDiagram";
import type { CaseStudy } from "../../data/types";

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function CaseStudyDrawer({ study, onClose }: CaseStudyDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!study) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close case study drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-canvas/75 backdrop-blur-xs"
          />

          {/* Slide-over panel */}
          <motion.div
            ref={panelRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-border-subtle bg-surface shadow-2xl"
          >
            {/* Sticky drawer header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border-subtle bg-surface/95 px-6 py-5 backdrop-blur-md">
              <div>
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  <span className="text-accent tabular-nums">{study.index}</span>
                  <span>/</span>
                  <span>{study.domain}</span>
                </div>
                <h2
                  id="case-study-drawer-title"
                  className="text-xl font-semibold tracking-[-0.02em] text-ink-primary sm:text-2xl"
                >
                  {study.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-strong bg-surface-2 text-ink-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-8 p-6 sm:p-8">
              {study.isPlaceholder && (
                <div className="rounded-md border border-dashed border-accent/60 bg-accent-soft px-4 py-3 text-xs leading-relaxed text-ink-primary">
                  <span className="font-mono font-semibold text-accent">DRAFT TEMPLATE: </span>
                  This case study slot demonstrates the interactive spec-sheet layout. Real
                  project architecture, constraints, and links will be integrated in Milestone 5.
                </div>
              )}

              {/* Quick Spec Bar */}
              <dl className="grid grid-cols-1 gap-4 rounded-md border border-border-subtle bg-canvas p-4 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Role
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-ink-primary">{study.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Status
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-ink-primary">{study.status}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Stack
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-ink-secondary">
                    {study.stack.join(" · ")}
                  </dd>
                </div>
              </dl>

              {/* Problem & Constraints */}
              <section aria-labelledby="drawer-problem-heading" className="space-y-3">
                <h3
                  id="drawer-problem-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
                >
                  01 / Problem &amp; Constraints
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">{study.problem}</p>
                <ul className="space-y-2 pt-1">
                  {study.constraints.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Interactive SVG Architecture */}
              <section aria-labelledby="drawer-arch-heading" className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="drawer-arch-heading"
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
                  >
                    02 / Architecture Diagram
                  </h3>
                  <span className="font-mono text-[10px] text-ink-muted">
                    Select any node to inspect
                  </span>
                </div>
                <ArchitectureDiagram
                  nodes={study.nodes}
                  edges={study.edges}
                  label={`${study.title} interactive architecture diagram`}
                />
              </section>

              {/* Key Decisions & Trade-offs */}
              <section aria-labelledby="drawer-tradeoffs-heading" className="space-y-3">
                <h3
                  id="drawer-tradeoffs-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
                >
                  03 / Key Decisions &amp; Trade-offs
                </h3>
                <div className="overflow-x-auto rounded-md border border-border-subtle">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead className="bg-surface-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      <tr>
                        <th className="border-b border-border-subtle px-3.5 py-2.5 font-medium">
                          Decision
                        </th>
                        <th className="border-b border-border-subtle px-3.5 py-2.5 font-medium">
                          Chosen
                        </th>
                        <th className="border-b border-border-subtle px-3.5 py-2.5 font-medium">
                          Alternative
                        </th>
                        <th className="border-b border-border-subtle px-3.5 py-2.5 font-medium">
                          Rationale
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle bg-canvas">
                      {study.tradeOffs.map((row) => (
                        <tr key={row.decision}>
                          <td className="px-3.5 py-3 font-medium text-ink-primary">
                            {row.decision}
                          </td>
                          <td className="px-3.5 py-3 font-mono text-signal-ok">{row.chosen}</td>
                          <td className="px-3.5 py-3 text-ink-muted">{row.alternative}</td>
                          <td className="px-3.5 py-3 leading-relaxed text-ink-secondary">
                            {row.rationale}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Reliability & Failure Modes */}
              <section aria-labelledby="drawer-reliability-heading" className="space-y-3">
                <h3
                  id="drawer-reliability-heading"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
                >
                  04 / Reliability &amp; Failure Modes
                </h3>
                <ul className="space-y-2">
                  {study.reliabilityNotes.map((note) => (
                    <li
                      key={note}
                      className="rounded-md border border-border-subtle bg-canvas px-4 py-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Verified Links */}
              {study.links.length > 0 && (
                <section aria-labelledby="drawer-links-heading" className="space-y-3">
                  <h3
                    id="drawer-links-heading"
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
                  >
                    05 / References
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {study.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface-2 px-3.5 py-2 font-mono text-xs text-ink-primary transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
