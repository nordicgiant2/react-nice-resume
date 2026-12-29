import { Suspense, lazy, useState } from "react";
import { ErrorBoundary } from "../../components/error/ErrorBoundary";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useCanRenderHero3D } from "../../hooks/useWebGLSupport";
import { StaticFallback } from "../../scene/StaticFallback";

const LazyHeroCanvas = lazy(() => import("../../scene/HeroCanvas"));

export function HeroSceneBoundary() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const canRender3D = useCanRenderHero3D(prefersReducedMotion);
  const [disabledAfterLoss, setDisabledAfterLoss] = useState(false);

  if (!canRender3D || disabledAfterLoss) {
    return <StaticFallback />;
  }

  return (
    <ErrorBoundary fallback={<StaticFallback />}>
      <Suspense fallback={<StaticFallback />}>
        <LazyHeroCanvas onContextLost={() => setDisabledAfterLoss(true)} />
      </Suspense>
    </ErrorBoundary>
  );
}
