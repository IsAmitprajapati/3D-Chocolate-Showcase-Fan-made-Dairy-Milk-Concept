'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import Wrapper3D from './Wrapper3D';
import Chunk from './Chunk';
import Lights from './Lights';
import { VARIANTS } from '@/lib/variants';

const COLS = 3;
const ROWS = 6;
const S = 0.29;
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x) => Math.min(1, Math.max(0, x));

function Scene({ progress }) {
  const wrap = useRef();
  const bar = useRef();
  const root = useRef();
  const pieces = useRef([]);
  const data = useMemo(() => {
    const out = [];
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        const base = new THREE.Vector3((c - (COLS - 1) / 2) * S, (r - (ROWS - 1) / 2) * S, 0);
        const dir = base.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6, rnd() * 1.2 + 0.2)).normalize();
        out.push({ base, dir, dist: 1.4 + rnd() * 1.6, spin: new THREE.Vector3(rnd() * 6 - 3, rnd() * 6 - 3, rnd() * 4 - 2), delay: rnd() * 0.25 });
      }
    return out;
  }, []);

  useFrame((state, dt) => {
    const p = progress.get();
    const t = state.clock.elapsedTime;
    // phase 1: wrapper slides off (0 -> 0.35)
    const w = ease(clamp01(p / 0.35));
    if (wrap.current) {
      wrap.current.position.set(w * 0.4, w * 4.2, w * 0.8);
      wrap.current.rotation.set(0, w * 1.8, w * -0.6);
      wrap.current.visible = w < 0.999;
    }
    // bar tilt toward the viewer
    if (root.current) {
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -state.pointer.y * 0.15, 4, dt);
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, state.pointer.x * 0.35 + Math.sin(t * 0.4) * 0.15, 4, dt);
    }
    if (bar.current) {
      const tilt = ease(clamp01((p - 0.3) / 0.2));
      bar.current.rotation.set(-tilt * 0.35, tilt * 0.3, -tilt * Math.PI / 2);
    }
    // phase 2: break apart (0.45 -> 1)
    data.forEach((d, i) => {
      const m = pieces.current[i];
      if (!m) return;
      const k = ease(clamp01((p - 0.45 - d.delay * 0.6) / 0.4));
      m.position.copy(d.base).addScaledVector(d.dir, k * d.dist);
      m.position.y += Math.sin(t * 1.2 + i) * 0.04 * k;
      m.rotation.set(d.spin.x * k + t * 0.2 * k, d.spin.y * k, d.spin.z * k);
    });
  });

  return (
    <>
      <Lights />
      <group ref={root}>
      <group ref={bar}>
        {data.map((d, i) => (
          <Chunk key={i} size={S - 0.012} ref={(el) => (pieces.current[i] = el)} />
        ))}
      </group>
      <group ref={wrap} scale={1.12}>
        <Wrapper3D variant={VARIANTS[0]} />
      </group>
      </group>
      <Sparkles count={60} scale={[5, 5, 3]} size={3} speed={0.3} color="#f6c64a" />
    </>
  );
}

export default function BreakScene({ progress }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.2], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <Scene progress={progress} />
    </Canvas>
  );
}
