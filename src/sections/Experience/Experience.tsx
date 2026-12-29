import { motion } from "motion/react";
import { Container } from "../../components/ui/Container";
import { SectionHeader } from "../../components/ui/SectionHeader";
import type { EducationItem, ExperienceItem } from "../../data/types";

interface ExperienceProps {
  experience: ExperienceItem[];
  education: EducationItem[];
}

export function Experience({ experience, education }: ExperienceProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <Container>
        <SectionHeader
          index="02"
          label="Background"
          title="Experience & Education"
          headingId="experience-heading"
        />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Experience timeline */}
          <div className="space-y-6 lg:col-span-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Engineering Experience
            </h3>
            <ol className="relative space-y-6 border-l border-border-subtle pl-6">
              {experience.map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-lg border border-border-subtle bg-surface p-5"
                >
                  <span
                    className={`absolute top-6 -left-[1.82rem] h-2.5 w-2.5 rounded-full border-2 border-canvas ${
                      item.isPlaceholder ? "bg-border-strong" : "bg-accent"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-ink-primary">{item.role}</h4>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-accent">{item.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{item.summary}</p>
                  {item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Education column */}
          <div className="space-y-6 lg:col-span-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-lg border border-border-subtle bg-surface p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-ink-primary">
                      {edu.institution}
                    </h4>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-accent">{edu.degree}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
