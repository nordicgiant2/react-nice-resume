import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { NodeTopology } from "./NodeTopology";
import { StaticFallback } from "./StaticFallback";

interface HeroCanvasProps {
  onContextLost?: () => void;
}

export default function HeroCanvas({ onContextLost }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let isVisible = true;
    let isTabVisible = !document.hidden;

    const update = () => setActive(isVisible && isTabVisible);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        update();
      },
      { threshold: 0.05 },
    );

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      update();
    };

    observer.observe(el);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (contextLost) {
    return <StaticFallback />;
  }

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0.3, 6.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (event: Event) => {
            event.preventDefault();
            setContextLost(true);
            onContextLost?.();
          };
          canvas.addEventListener("webglcontextlost", handleLost, false);
        }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 5]} intensity={1.35} color="#EDF1F5" />
        <pointLight position={[0, 0, 1]} intensity={1.1} distance={6} color="#E09F3E" />
        <NodeTopology />
      </Canvas>
    </div>
  );
}
