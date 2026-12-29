import { ArrowUp } from "lucide-react";
import { Container } from "../ui/Container";
import type { Profile } from "../../data/types";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-canvas py-10">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono text-xs text-ink-secondary">
            &copy; {year} {profile.name}
            <span className="mx-2 text-border-strong" aria-hidden="true">
              /
            </span>
            <span className="text-ink-muted">{profile.location}</span>
          </p>
          <p className="font-mono text-[11px] text-ink-muted">
            Built with React 19, TypeScript, Tailwind CSS v4 &amp; optional R3F.
          </p>
        </div>

        <div className="flex items-center gap-5">
          {profile.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target={social.id === "email" ? undefined : "_blank"}
              rel={social.id === "email" ? undefined : "noopener noreferrer"}
              aria-label={social.label}
              className="font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
            >
              {social.label}
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle text-ink-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
