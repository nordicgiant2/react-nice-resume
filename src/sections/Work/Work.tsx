import { motion } from "motion/react";
import { Container } from "../../components/ui/Container";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";
import type { CaseStudy } from "../../data/types";

interface WorkProps {
  caseStudies: CaseStudy[];
  onSelectStudy: (slug: string, triggerEl: HTMLButtonElement | null) => void;
}

export function Work({ caseStudies, onSelectStudy }: WorkProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-border-subtle py-20 sm:py-24"
    >
      <Container>
        <SectionHeader
          index="01"
          label="Selected Engineering Work"
          title="Architecture Case Studies"
          description="Interactive schematics documenting problem constraints, data flows, trade-offs, and failure handling. Slots below are structured templates awaiting your verified projects in Milestone 5."
          headingId="work-heading"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {caseStudies.map((study) => (
            <ProjectCard key={study.slug} study={study} onSelect={onSelectStudy} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
