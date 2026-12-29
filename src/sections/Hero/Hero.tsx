import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Container } from "../../components/ui/Container";
import { HeroSceneBoundary } from "./HeroSceneBoundary";
import type { Profile } from "../../data/types";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const github = profile.socials.find((s) => s.id === "github");
  const linkedin = profile.socials.find((s) => s.id === "linkedin");
  const hasResume = Boolean(profile.resumeUrl);

  return (
    <section id="home" className="relative overflow-hidden border-b border-border-subtle">
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative grid min-h-[calc(100vh-4rem)] max-h-[820px] items-center gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* Left column — Identity & positioning */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-[11px] text-ink-secondary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal-ok" aria-hidden="true" />
            <span>{profile.availabilityNote}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary sm:text-5xl lg:text-[3.5rem]"
          >
            {profile.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-secondary sm:text-[17px]"
          >
            {profile.subheadline}
          </motion.p>

          {/* Compact tech focus line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
          >
            {profile.focusLine.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                <span>{item}</span>
                {index < profile.focusLine.length - 1 && (
                  <span className="text-border-strong" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-canvas transition-colors hover:bg-accent-hover"
            >
              <span>Selected Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {hasResume && (
              <a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2.5 font-mono text-xs text-ink-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <div className="flex items-center gap-2 pl-1">
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right column — Lazy R3F topology with immediate SVG fallback */}
        <div className="relative flex h-[260px] items-center justify-center sm:h-[340px] lg:col-span-5 lg:h-[420px]">
          <HeroSceneBoundary />
          <div
            className="pointer-events-none absolute right-2 bottom-2 hidden rounded border border-border-subtle bg-canvas/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:block"
            aria-hidden="true"
          >
            Topology · Live Mesh
          </div>
        </div>
      </Container>
    </section>
  );
}
