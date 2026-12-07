'use client';
import { forwardRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export const chocolateMaterial = new THREE.MeshPhysicalMaterial({
  color: '#3a1709',
  roughness: 0.38,
  clearcoat: 0.45,
  clearcoatRoughness: 0.45,
  sheen: 0.25,
  sheenColor: new THREE.Color('#7a4a2a'),
});

/** A single embossed chocolate square. size = edge length */
const Chunk = forwardRef(function Chunk({ size = 0.3, ...props }, ref) {
  return (
    <group ref={ref} {...props}>
      <RoundedBox args={[size, size, size * 0.32]} radius={size * 0.06} smoothness={3} material={chocolateMaterial} castShadow />
      <RoundedBox
        args={[size * 0.72, size * 0.72, size * 0.12]}
        radius={size * 0.05}
        smoothness={3}
        position-z={size * 0.18}
        material={chocolateMaterial}
      />
    </group>
  );
});

export default Chunk;
