import { useCallback, useEffect, useState } from "react";

const PREFIX = "#work/";

function readSlugFromHash(validSlugs: Set<string>): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash;
  if (!hash.startsWith(PREFIX)) return null;
  const candidate = decodeURIComponent(hash.slice(PREFIX.length));
  return validSlugs.has(candidate) ? candidate : null;
}

export function useCaseStudyHash(validSlugs: string[]) {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    readSlugFromHash(new Set(validSlugs)),
  );

  useEffect(() => {
    const slugSet = new Set(validSlugs);
    const syncFromHash = () => setActiveSlug(readSlugFromHash(slugSet));
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [validSlugs]);

  const openCaseStudy = useCallback((slug: string) => {
    setActiveSlug(slug);
    const nextHash = `${PREFIX}${encodeURIComponent(slug)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveSlug(null);
    if (window.location.hash.startsWith(PREFIX)) {
      window.history.pushState(null, "", `${window.location.pathname}${window.location.search}#work`);
    }
  }, []);

  return { activeSlug, openCaseStudy, closeCaseStudy };
}
