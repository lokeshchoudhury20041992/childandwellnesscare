"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GrowthRibbon3DProps {
  progressRef: MutableRefObject<number>;
}

const TUBULAR_SEGMENTS = 180;
const RADIAL_SEGMENTS = 14;

function buildRibbonResources() {
  // Smooth organic S-curve descending vertically from Newborn -> Infant -> Child -> Teen
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 5.4, -0.4),
    new THREE.Vector3(-1.35, 4.1, 0.35),
    new THREE.Vector3(0.15, 2.7, -0.25),
    new THREE.Vector3(1.45, 1.3, 0.45),
    new THREE.Vector3(-0.2, -0.1, -0.2),
    new THREE.Vector3(-1.4, -1.55, 0.4),
    new THREE.Vector3(0.25, -2.95, -0.15),
    new THREE.Vector3(1.25, -4.3, 0.35),
    new THREE.Vector3(0.0, -5.5, -0.3),
  ]);

  const geometry = new THREE.TubeGeometry(curve, TUBULAR_SEGMENTS, 0.145, RADIAL_SEGMENTS, false);

  // Vertex color gradient: sky -> teal -> mint -> coral pearl
  const colors = [
    new THREE.Color("#88CBEB"),
    new THREE.Color("#1C8C8C"),
    new THREE.Color("#7ED0B0"),
    new THREE.Color("#FF9E88"),
  ];
  const posAttr = geometry.attributes.position;
  const vertexColors = new Float32Array(posAttr.count * 3);
  const vertsPerRing = RADIAL_SEGMENTS + 1;
  const tmpColor = new THREE.Color();

  for (let i = 0; i <= TUBULAR_SEGMENTS; i++) {
    const t = i / TUBULAR_SEGMENTS;
    const scaled = t * (colors.length - 1);
    const idx = Math.min(colors.length - 2, Math.floor(scaled));
    const localT = scaled - idx;
    tmpColor.copy(colors[idx]).lerp(colors[idx + 1], localT);

    for (let j = 0; j < vertsPerRing; j++) {
      const vi = (i * vertsPerRing + j) * 3;
      vertexColors[vi] = tmpColor.r;
      vertexColors[vi + 1] = tmpColor.g;
      vertexColors[vi + 2] = tmpColor.b;
    }
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(vertexColors, 3));

  const totalIndices = geometry.index ? geometry.index.count : 0;

  // Background ghost guide tube (very delicate translucent track)
  const guideGeometry = new THREE.TubeGeometry(curve, 120, 0.045, 8, false);

  return { curve, geometry, guideGeometry, totalIndices };
}

function RibbonScene({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { curve, geometry, guideGeometry, totalIndices } = useMemo(buildRibbonResources, []);
  const smoothProgress = useRef(0.08);
  const tipRef = useRef<THREE.Mesh | null>(null);
  const haloRef = useRef<THREE.Mesh | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);

  const milestones = useMemo(() => {
    const stops = [0.14, 0.38, 0.63, 0.88];
    const palette = ["#1C8C8C", "#5AAED8", "#FF8A70", "#143A5A"];
    return stops.map((t, i) => ({
      t,
      pos: curve.getPointAt(t),
      color: palette[i],
    }));
  }, [curve]);

  useFrame((state, delta) => {
    const target = Math.max(0.04, Math.min(1, progressRef.current));
    const damp = Math.min(1, delta * 5.2);
    smoothProgress.current += (target - smoothProgress.current) * damp;

    const p = smoothProgress.current;
    // Draw geometry smoothly in ring-aligned chunks (6 indices per quad * RADIAL_SEGMENTS)
    const indicesPerSeg = RADIAL_SEGMENTS * 6;
    const drawSegs = Math.max(1, Math.floor(p * TUBULAR_SEGMENTS));
    const drawCount = Math.min(totalIndices, drawSegs * indicesPerSeg);
    geometry.setDrawRange(0, drawCount);

    // Move camera gently along ribbon Y axis as user scrolls
    const pt = curve.getPointAt(p);
    if (tipRef.current) {
      tipRef.current.position.copy(pt);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.09;
      tipRef.current.scale.setScalar(pulse);
    }
    if (haloRef.current) {
      haloRef.current.position.copy(pt);
      const haloPulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.14;
      haloRef.current.scale.setScalar(haloPulse);
    }

    // Subtle organic breathing sway
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.05;
    }

    const desiredCamY = THREE.MathUtils.lerp(3.1, -3.1, p);
    state.camera.position.y += (desiredCamY - state.camera.position.y) * Math.min(1, delta * 4);
    state.camera.lookAt(0, state.camera.position.y - 0.15, 0);
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={1.3} color="#FFFFFF" />
      <directionalLight position={[5, 6, 6]} intensity={1.4} color="#FFFFFF" />
      <directionalLight position={[-5, -3, 3]} intensity={0.75} color="#D9F2E6" />
      <pointLight position={[2, 2, 4]} intensity={0.7} color="#BFE3F5" />

      {/* Subtle translucent guide rail showing the full path ahead */}
      <mesh geometry={guideGeometry}>
        <meshStandardMaterial color="#BFE3F5" transparent opacity={0.32} roughness={0.6} />
      </mesh>

      {/* Main scroll-drawn glossy 3D growth ribbon */}
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          vertexColors
          roughness={0.14}
          metalness={0.04}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Milestone pearl beads along the ribbon */}
      {milestones.map((m, i) => (
        <mesh key={i} position={m.pos}>
          <sphereGeometry args={[0.19, 28, 28]} />
          <meshPhysicalMaterial
            color={m.color}
            roughness={0.1}
            clearcoat={1}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}

      {/* Leading glowing pearl tip that travels as the ribbon draws */}
      <mesh ref={tipRef}>
        <sphereGeometry args={[0.21, 32, 32]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          emissive="#1C8C8C"
          emissiveIntensity={0.45}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>
      <mesh ref={haloRef}>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshBasicMaterial color="#BFE3F5" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function GrowthRibbon3D({ progressRef }: GrowthRibbon3DProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.1, 7.6], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
      aria-hidden="true"
    >
      <RibbonScene progressRef={progressRef} />
    </Canvas>
  );
}
