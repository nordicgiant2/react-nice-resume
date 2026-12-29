import { useCallback, useMemo, useRef } from "react";
import { MotionConfig } from "motion/react";
import { PORTFOLIO_DATA } from "./data/portfolio";
import { SkipLink } from "./components/ui/SkipLink";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./sections/Hero/Hero";
import { Work } from "./sections/Work/Work";
import { CaseStudyDrawer } from "./sections/Work/CaseStudyDrawer";
import { Experience } from "./sections/Experience/Experience";
import { Stack } from "./sections/Stack/Stack";
import { Notes } from "./sections/Notes/Notes";
import { AboutContact } from "./sections/AboutContact/AboutContact";
import { useActiveSection } from "./hooks/useActiveSection";
import { useCaseStudyHash } from "./hooks/useCaseStudyHash";

export default function App() {
  const { profile, caseStudies, experience, education, skillGroups, notes } = PORTFOLIO_DATA;
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const navItems = useMemo(() => {
    const items = [
      { id: "work", label: "Work" },
      { id: "experience", label: "Experience" },
      { id: "stack", label: "Stack" },
      { id: "about", label: "About" },
    ];
    return items;
  }, []);

  const sectionIds = useMemo(
    () => ["home", "work", "experience", "stack", ...(notes.length > 0 ? ["notes"] : []), "about"],
    [notes.length],
  );

  const validSlugs = useMemo(() => caseStudies.map((study) => study.slug), [caseStudies]);
  const activeSection = useActiveSection(sectionIds);
  const { activeSlug, openCaseStudy, closeCaseStudy } = useCaseStudyHash(validSlugs);

  const activeStudy = useMemo(
    () => caseStudies.find((study) => study.slug === activeSlug) ?? null,
    [caseStudies, activeSlug],
  );

  const handleSelectStudy = useCallback(
    (slug: string, triggerEl: HTMLButtonElement | null) => {
      triggerRef.current = triggerEl;
      openCaseStudy(slug);
    },
    [openCaseStudy],
  );

  const handleCloseDrawer = useCallback(() => {
    closeCaseStudy();
    const triggerEl = triggerRef.current;
    if (triggerEl) {
      window.requestAnimationFrame(() => triggerEl.focus());
      triggerRef.current = null;
    }
  }, [closeCaseStudy]);

  const aboutIndex = notes.length > 0 ? "05" : "04";

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
        <SkipLink />
        <Navbar profile={profile} navItems={navItems} activeSection={activeSection} />

        <main id="main-content" className="flex-1">
          <Hero profile={profile} />
          <Work caseStudies={caseStudies} onSelectStudy={handleSelectStudy} />
          <Experience experience={experience} education={education} />
          <Stack skillGroups={skillGroups} />
          <Notes notes={notes} />
          <AboutContact profile={profile} sectionIndex={aboutIndex} />
        </main>

        <Footer profile={profile} />

        <CaseStudyDrawer study={activeStudy} onClose={handleCloseDrawer} />
      </div>
    </MotionConfig>
  );
}
