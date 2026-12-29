import { useEffect, useState } from "react";

function detectWebGL(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useCanRenderHero3D(prefersReducedMotion: boolean): boolean {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined" || !window.matchMedia) {
      setCanRender(false);
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const webglAvailable = detectWebGL();

    const update = () => {
      setCanRender(desktopQuery.matches && webglAvailable);
    };

    update();
    desktopQuery.addEventListener("change", update);
    return () => desktopQuery.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  return canRender;
}
