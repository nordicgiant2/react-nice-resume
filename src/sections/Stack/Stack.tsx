import { motion } from "motion/react";
import { Container } from "../../components/ui/Container";
import { SectionHeader } from "../../components/ui/SectionHeader";
import type { SkillGroup } from "../../data/types";

interface StackProps {
  skillGroups: SkillGroup[];
}

export function Stack({ skillGroups }: StackProps) {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <Container>
        <SectionHeader
          index="03"
          label="Capabilities"
          title="Technical Stack"
          description="Grouped by system boundary rather than arbitrary percentage bars."
          headingId="stack-heading"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-lg border border-border-subtle bg-surface p-5"
            >
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                {group.category}
              </h3>
              <p className="mt-1.5 text-xs text-ink-muted">{group.description}</p>
              <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4">
                {group.items.map((item) => (
                  <li key={item} className="font-mono text-xs text-ink-primary">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
