import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container } from "../ui/Container";
import type { Profile } from "../../data/types";

interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  profile: Profile;
  navItems: NavItem[];
  activeSection: string;
}

export function Navbar({ profile, navItems, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const hasResume = Boolean(profile.resumeUrl);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-border-subtle bg-canvas/90 backdrop-blur-md"
          : "border-b border-transparent bg-canvas/60 backdrop-blur-sm"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-wider text-ink-primary transition-colors hover:text-accent"
        >
          <span
            className="inline-block h-2 w-2 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{profile.name}</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded px-3 py-2 font-mono text-xs tracking-wide transition-colors ${
                  isActive ? "text-ink-primary" : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-accent"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </a>
            );
          })}

          {hasResume ? (
            <a
              href={profile.resumeUrl}
              download={profile.resumeDownloadName}
              className="ml-3 inline-flex items-center gap-1 rounded-md border border-border-strong bg-surface px-3 py-1.5 font-mono text-xs text-ink-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="ml-3 inline-flex items-center gap-1.5 rounded-md border border-dashed border-border-strong px-3 py-1.5 font-mono text-[11px] text-ink-muted"
              title="Updated PDF resume will be added in Milestone 5"
            >
              Resume pending
            </span>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          ref={toggleBtnRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle text-ink-primary transition-colors hover:border-border-strong hover:text-accent md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile primary"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-surface md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-md px-3 py-2.5 font-mono text-sm transition-colors ${
                      isActive
                        ? "bg-accent-soft text-accent"
                        : "text-ink-secondary hover:bg-surface-2 hover:text-ink-primary"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              {hasResume ? (
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeDownloadName}
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface-2 px-3 py-2.5 font-mono text-sm text-ink-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="mt-2 inline-flex items-center justify-center rounded-md border border-dashed border-border-strong px-3 py-2 font-mono text-xs text-ink-muted">
                  Resume PDF pending update (M5)
                </span>
              )}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
