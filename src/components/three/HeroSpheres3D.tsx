"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";

interface SphereSpec {
  id: string;
  base: [number, number, number];
  radius: number;
  color: string;
  emissive: string;
  speed: number;
  phase: number;
  parallax: number;
  transmission: number;
  roughness: number;
}

const SPHERES: SphereSpec[] = [
  {
    id: "sky-large",
    base: [-1.45, 1.55, -0.45],
    radius: 0.48,
    color: "#BFE3F5",
    emissive: "#5CA8CF",
    speed: 0.65,
    phase: 0.2,
    parallax: 0.28,
    transmission: 0.62,
    roughness: 0.08,
  },
  {
    id: "mint-top",
    base: [1.95, 1.65, 0.2],
    radius: 0.42,
    color: "#D9F2E6",
    emissive: "#6BC4A6",
    speed: 0.85,
    phase: 1.5,
    parallax: 0.48,
    transmission: 0.58,
    roughness: 0.07,
  },
  {
    id: "teal-bottom-left",
    base: [-1.85, -1.55, 0.45],
    radius: 0.36,
    color: "#6BC1C1",
    emissive: "#1C8C8C",
    speed: 0.72,
    phase: 2.8,
    parallax: 0.55,
    transmission: 0.45,
    roughness: 0.1,
  },
  {
    id: "coral-accent",
    base: [2.15, -0.75, 0.65],
    radius: 0.28,
    color: "#FFA792",
    emissive: "#FF8A70",
    speed: 1.0,
    phase: 4.1,
    parallax: 0.62,
    transmission: 0.42,
    roughness: 0.11,
  },
  {
    id: "pearl-mini",
    base: [1.55, -1.85, -0.2],
    radius: 0.22,
    color: "#EAF7FB",
    emissive: "#BFE3F5",
    speed: 0.9,
    phase: 5.0,
    parallax: 0.3,
    transmission: 0.7,
    roughness: 0.05,
  },
  {
    id: "sky-mini",
    base: [-1.75, -0.25, -0.55],
    radius: 0.19,
    color: "#D9F2E6",
    emissive: "#1C8C8C",
    speed: 1.15,
    phase: 0.9,
    parallax: 0.22,
    transmission: 0.64,
    roughness: 0.08,
  },
];

function SpheresScene({ pointer }: { pointer: { current: { x: number; y: number } } }) {
  const groupRef = useRef<Group | null>(null);
  const meshRefs = useRef<(Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = Math.min(1, delta * 3.5);

    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.current.x * 0.16 - groupRef.current.rotation.y) * damp;
      groupRef.current.rotation.x += (-pointer.current.y * 0.12 - groupRef.current.rotation.x) * damp;
    }

    SPHERES.forEach((s, i) => {
      const m = meshRefs.current[i];
      if (!m) return;
      const targetX = s.base[0] + pointer.current.x * s.parallax + Math.cos(t * s.speed * 0.6 + s.phase) * 0.09;
      const targetY = s.base[1] + pointer.current.y * s.parallax * 0.8 + Math.sin(t * s.speed + s.phase) * 0.14;
      m.position.x += (targetX - m.position.x) * damp;
      m.position.y += (targetY - m.position.y) * damp;
      m.position.z = s.base[2];
    });
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={1.35} color="#FFFFFF" />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFFFFF" />
      <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#BFE3F5" />
      <pointLight position={[3, -3, 4]} intensity={0.9} color="#FFE4DC" />
      {SPHERES.map((s, i) => (
        <mesh
          key={s.id}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          position={s.base}
        >
          <sphereGeometry args={[s.radius, 40, 40]} />
          <meshPhysicalMaterial
            color={s.color}
            emissive={s.emissive}
            emissiveIntensity={0.14}
            roughness={s.roughness}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.78}
            ior={1.36}
            reflectivity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroSpheres3D() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      pointer.current.x = Math.max(-1, Math.min(1, nx));
      pointer.current.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
      aria-hidden="true"
    >
      <SpheresScene pointer={pointer} />
    </Canvas>
  );
}
