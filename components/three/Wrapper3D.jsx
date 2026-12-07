'use client';
import { useMemo } from 'react';
import * as THREE from 'three';
import { getTextures } from '@/lib/textures';

export const BODY_W = 1;
export const BODY_H = 2.2;
const CRIMP_H = 0.2;

function makePillow(w, h, depth) {
  const g = new THREE.PlaneGeometry(w, h, 48, 96);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const nx = p.getX(i) / (w / 2);
    const ny = p.getY(i) / (h / 2);
    const z =
      depth *
      Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(nx), 4))) *
      Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(ny), 12)));
    p.setZ(i, z);
  }
  g.computeVertexNormals();
  return g;
}

function makeCrimp(w, h) {
  const g = new THREE.PlaneGeometry(w, h, 128, 2);
  const p = g.attributes.position;
  const pleats = 32;
  for (let i = 0; i < p.count; i++) {
    const u = (p.getX(i) / w + 0.5) * pleats * 2;
    const tri = Math.abs((u % 2) - 1) * 2 - 1;
    p.setZ(i, tri * 0.008);
  }
  g.computeVertexNormals();
  return g;
}

let shared;
function geos() {
  if (!shared) shared = { pillow: makePillow(BODY_W, BODY_H, 0.13), crimp: makeCrimp(BODY_W, CRIMP_H) };
  return shared;
}

const foilProps = { roughness: 0.3, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.2 };

export default function Wrapper3D({ variant, ...props }) {
  const { pillow, crimp } = geos();
  const tex = useMemo(() => getTextures(variant), [variant]);
  return (
    <group {...props}>
      <mesh geometry={pillow} castShadow>
        <meshPhysicalMaterial map={tex.front} {...foilProps} />
      </mesh>
      <mesh geometry={pillow} rotation-y={Math.PI}>
        <meshPhysicalMaterial map={tex.back} {...foilProps} />
      </mesh>
      <mesh geometry={crimp} position-y={BODY_H / 2 + CRIMP_H / 2 - 0.002}>
        <meshPhysicalMaterial map={tex.crimp} alphaTest={0.5} side={THREE.DoubleSide} {...foilProps} metalness={0.45} />
      </mesh>
      <mesh geometry={crimp} position-y={-BODY_H / 2 - CRIMP_H / 2 + 0.002} rotation-z={Math.PI}>
        <meshPhysicalMaterial map={tex.crimp} alphaTest={0.5} side={THREE.DoubleSide} {...foilProps} metalness={0.45} />
      </mesh>
    </group>
  );
}
