import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import profilePic from "../../assets/profilepic.jpg";
import { Container } from "../../components/ui/Container";
import { CopyEmailButton } from "../../components/ui/CopyEmailButton";
import { SectionHeader } from "../../components/ui/SectionHeader";
import type { Profile } from "../../data/types";

interface AboutContactProps {
  profile: Profile;
  sectionIndex: string;
}

export function AboutContact({ profile, sectionIndex }: AboutContactProps) {
  const github = profile.socials.find((s) => s.id === "github");
  const linkedin = profile.socials.find((s) => s.id === "linkedin");

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          index={sectionIndex}
          label="About & Contact"
          title="Let’s Talk Systems"
          headingId="about-heading"
        />

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Portrait + bio */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start lg:col-span-7">
            <img
              src={profilePic}
              alt={`${profile.name} portrait`}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-24 w-24 shrink-0 rounded-lg border border-border-strong object-cover sm:h-28 sm:w-28"
            />
            <div className="space-y-4">
              <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink-secondary">
                {profile.bio}
              </p>
              <p className="font-mono text-xs text-ink-muted">
                Based in {profile.location} · Direct contact via email or LinkedIn.
              </p>
            </div>
          </div>

          {/* Direct contact card — zero third-party form services, zero exposed phone/street */}
          <div
            id="contact"
            className="rounded-lg border border-border-subtle bg-surface p-6 lg:col-span-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Direct Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 inline-flex items-center gap-2 font-mono text-sm font-medium text-ink-primary break-all transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>

            <div className="mt-4">
              <CopyEmailButton email={profile.email} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-border-subtle pt-5">
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-canvas px-3.5 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-canvas px-3.5 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
