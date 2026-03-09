"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles() {
  const ref = useRef<THREE.Points>(null);

  const count = 2000;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.04;
    ref.current.rotation.x = clock.getElapsedTime() * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#6dffd6" size={0.012} sizeAttenuation depthWrite={false} opacity={0.5} />
    </Points>
  );
}

export default function ParticleField() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 75 }} className="absolute inset-0" dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: "high-performance" }}>
      <Particles />
    </Canvas>
  );
}