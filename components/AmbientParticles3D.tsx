'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function FloatingCottonMotifs() {
  const groupRef = useRef<THREE.Group>(null);

  const rings = useMemo(
    () => [
      { pos: [-2.4, 0.8, -1.5] as [number, number, number], scale: 0.6, speed: 0.25 },
      { pos: [2.6, -0.6, -2.0] as [number, number, number], scale: 0.85, speed: -0.2 },
      { pos: [0.4, 1.8, -3.2] as [number, number, number], scale: 0.45, speed: 0.3 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <Sparkles
        count={48}
        scale={[10, 6, 6]}
        size={1.8}
        speed={0.28}
        opacity={0.45}
        color="#C69B62"
      />
      <Sparkles
        count={36}
        scale={[9, 5, 5]}
        size={1.4}
        speed={0.2}
        opacity={0.35}
        color="#A94319"
      />
      {rings.map((ring, idx) => (
        <Float key={idx} speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
          <mesh position={ring.pos} scale={ring.scale} rotation={[0.4, idx, 0.2]}>
            <torusGeometry args={[1, 0.008, 8, 64]} />
            <meshBasicMaterial color="#A94319" transparent opacity={0.18} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function AmbientParticles3D() {
  return (
    <div
      className="pointer-events-none absolute inset-0 hidden md:block"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.4} />
        <FloatingCottonMotifs />
      </Canvas>
    </div>
  );
}
