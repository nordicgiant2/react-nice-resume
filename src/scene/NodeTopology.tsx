import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NodeSpec {
  pos: THREE.Vector3;
  scale: number;
  isHub?: boolean;
}

const NODE_COORDS: Array<[number, number, number, number, boolean?]> = [
  [0, 0, 0, 1.35, true],
  [-1.95, 0.9, -0.3, 0.92],
  [-1.65, -1.05, 0.45, 0.85],
  [1.7, 0.85, 0.35, 0.95],
  [1.85, -0.8, -0.45, 0.88],
  [-0.25, 1.65, -0.55, 0.78],
  [0.2, -1.6, 0.25, 0.8],
  [0.55, 0.2, 1.65, 0.82],
  [-0.65, -0.25, -1.65, 0.75],
  [2.55, 0.05, -0.1, 0.7],
  [-2.45, -0.1, -0.45, 0.68],
];

const EDGE_PAIRS: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [0, 8],
  [1, 5],
  [1, 2],
  [1, 10],
  [2, 6],
  [2, 10],
  [3, 5],
  [3, 4],
  [3, 9],
  [4, 6],
  [4, 9],
  [5, 8],
  [6, 7],
  [3, 7],
  [2, 8],
];

const PULSE_ROUTES: Array<{ edgeIndex: number; speed: number; offset: number }> = [
  { edgeIndex: 0, speed: 0.26, offset: 0.0 },
  { edgeIndex: 2, speed: 0.22, offset: 0.42 },
  { edgeIndex: 3, speed: 0.29, offset: 0.18 },
  { edgeIndex: 6, speed: 0.24, offset: 0.75 },
  { edgeIndex: 15, speed: 0.21, offset: 0.52 },
  { edgeIndex: 10, speed: 0.25, offset: 0.31 },
];

export function NodeTopology() {
  const groupRef = useRef<THREE.Group>(null);
  const pulsesRef = useRef<Array<THREE.Mesh | null>>([]);
  const pointerTarget = useRef({ x: 0, y: 0 });

  const nodes = useMemo<NodeSpec[]>(
    () =>
      NODE_COORDS.map(([x, y, z, scale, isHub]) => ({
        pos: new THREE.Vector3(x, y, z),
        scale,
        isHub,
      })),
    [],
  );

  const lineGeometry = useMemo(() => {
    const positions = new Float32Array(EDGE_PAIRS.length * 2 * 3);
    EDGE_PAIRS.forEach(([a, b], idx) => {
      const start = nodes[a].pos;
      const end = nodes[b].pos;
      positions.set([start.x, start.y, start.z, end.x, end.y, end.z], idx * 6);
    });
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [nodes]);

  const nodeGeometry = useMemo(() => new THREE.IcosahedronGeometry(0.11, 1), []);
  const pulseGeometry = useMemo(() => new THREE.SphereGeometry(0.045, 10, 10), []);
  const ringGeometry = useMemo(() => new THREE.RingGeometry(0.28, 0.3, 48), []);

  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#333D4C",
        transparent: true,
        opacity: 0.72,
      }),
    [],
  );

  const slateMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#222A36",
        roughness: 0.55,
        metalness: 0.25,
        emissive: "#0D1117",
      }),
    [],
  );

  const hubMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E09F3E",
        emissive: "#E09F3E",
        emissiveIntensity: 0.45,
        roughness: 0.35,
        metalness: 0.2,
      }),
    [],
  );

  const pulseMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#E09F3E",
      }),
    [],
  );

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#E09F3E",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.32,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      nodeGeometry.dispose();
      pulseGeometry.dispose();
      ringGeometry.dispose();
      lineMaterial.dispose();
      slateMaterial.dispose();
      hubMaterial.dispose();
      pulseMaterial.dispose();
      ringMaterial.dispose();
    };
  }, [
    lineGeometry,
    nodeGeometry,
    pulseGeometry,
    ringGeometry,
    lineMaterial,
    slateMaterial,
    hubMaterial,
    pulseMaterial,
    ringMaterial,
  ]);

  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    if (!group) return;

    pointerTarget.current.x = state.pointer.x * 0.22;
    pointerTarget.current.y = state.pointer.y * 0.14;

    group.rotation.y += dt * 0.08;
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.18 + pointerTarget.current.y,
      dt * 2.5,
    );
    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      -pointerTarget.current.x * 0.3,
      dt * 2.5,
    );

    const elapsed = state.clock.getElapsedTime();
    PULSE_ROUTES.forEach((route, idx) => {
      const mesh = pulsesRef.current[idx];
      if (!mesh) return;
      const [a, b] = EDGE_PAIRS[route.edgeIndex];
      const t = (elapsed * route.speed + route.offset) % 1;
      tempVec.lerpVectors(nodes[a].pos, nodes[b].pos, t);
      mesh.position.copy(tempVec);
    });
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeometry} material={lineMaterial} />

      {nodes.map((node, index) => (
        <mesh
          key={index}
          position={node.pos}
          scale={node.scale}
          geometry={nodeGeometry}
          material={node.isHub ? hubMaterial : slateMaterial}
        />
      ))}

      <mesh geometry={ringGeometry} material={ringMaterial} rotation={[Math.PI / 2.2, 0, 0]} />

      {PULSE_ROUTES.map((_, idx) => (
        <mesh
          key={`pulse-${idx}`}
          ref={(el) => {
            pulsesRef.current[idx] = el;
          }}
          geometry={pulseGeometry}
          material={pulseMaterial}
        />
      ))}
    </group>
  );
}
