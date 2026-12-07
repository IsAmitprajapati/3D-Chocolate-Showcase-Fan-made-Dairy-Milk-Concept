'use client';
import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import Wrapper3D from './Wrapper3D';
import Chunk from './Chunk';
import Lights from './Lights';
import { VARIANTS } from '@/lib/variants';

function SpinningWrapper({ index, drag }) {
  const g = useRef();
  const target = useRef(0);
  const prev = useRef(index);
  const pop = useRef(1);
  useEffect(() => {
    const dir = index > prev.current ? 1 : -1;
    target.current += dir * Math.PI * 2;
    prev.current = index;
    pop.current = 0;
  }, [index]);
  useFrame((state, dt) => {
    if (!g.current) return;
    const t = state.clock.elapsedTime;
    pop.current = Math.min(1, pop.current + dt * 1.6);
    const goal = target.current + drag.current + Math.sin(t * 0.5) * 0.35;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, goal, 3.5, dt);
    const s = 1.15 + Math.sin(pop.current * Math.PI) * 0.14;
    g.current.scale.setScalar(s);
  });
  return (
    <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.5}>
      <group ref={g}>
        <Wrapper3D variant={VARIANTS[index]} />
      </group>
    </Float>
  );
}

function Orbit() {
  const g = useRef();
  useFrame((s, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.35;
  });
  return (
    <group ref={g} rotation-x={0.25}>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <Chunk key={i} size={0.2} position={[Math.cos(a) * 1.5, Math.sin(a * 2) * 0.3, Math.sin(a) * 1.5]} rotation={[a, a * 2, 0]} />;
      })}
    </group>
  );
}

export default function ShowcaseScene({ index, drag }) {
  const v = VARIANTS[index];
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.6], fov: 36 }} gl={{ antialias: true, alpha: true }}>
      <Lights accent={v.accent} />
      <SpinningWrapper index={index} drag={drag} />
      <Orbit />
      <Sparkles key={v.id} count={50} scale={[4, 4, 3]} size={3.5} speed={0.5} color={v.accent} />
      <ContactShadows position={[0, -1.75, 0]} opacity={0.5} scale={5} blur={2.4} far={3} color="#0a0018" />
    </Canvas>
  );
}
