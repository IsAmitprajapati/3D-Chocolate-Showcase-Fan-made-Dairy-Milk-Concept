'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import Wrapper3D from './Wrapper3D';
import Chunk from './Chunk';
import Lights from './Lights';
import { VARIANTS } from '@/lib/variants';

function HeroWrapper() {
  const g = useRef();
  const start = useRef(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const k = Math.min(1, (t - start.current) / 1.6);
    const intro = 1 - Math.pow(1 - k, 4);
    const { x, y } = state.pointer;
    const targetY = x * 0.55 + Math.sin(t * 0.6) * 0.25 + (1 - intro) * Math.PI * 2;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, targetY, 4, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -y * 0.25, 4, dt);
    g.current.scale.setScalar(0.4 + intro * 0.6);
  });
  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={g} rotation-z={-0.12}>
        <Wrapper3D variant={VARIANTS[0]} />
      </group>
    </Float>
  );
}

function FloatingChunks() {
  const items = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3;
        const r = 1.55 + (i % 3) * 0.35;
        return {
          pos: [Math.cos(a) * r, Math.sin(a) * r * 0.85, -0.4 + (i % 4) * 0.35],
          rot: [i * 0.7, i * 1.3, i * 0.4],
          size: 0.18 + (i % 4) * 0.05,
          speed: 1 + (i % 5) * 0.4,
        };
      }),
    []
  );
  const group = useRef();
  useFrame((s, dt) => {
    if (group.current) group.current.rotation.z += dt * 0.06;
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Float key={i} speed={it.speed} rotationIntensity={2} floatIntensity={1.5}>
          <Chunk position={it.pos} rotation={it.rot} size={it.size} />
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <Lights />
      <HeroWrapper />
      <FloatingChunks />
      <Sparkles count={70} scale={[6, 5, 3]} size={3} speed={0.4} color="#f6c64a" />
      <ContactShadows position={[0, -1.9, 0]} opacity={0.45} scale={6} blur={2.6} far={3} color="#12002a" />
    </Canvas>
  );
}
