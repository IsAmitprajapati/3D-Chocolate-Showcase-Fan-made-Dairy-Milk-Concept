'use client';
import { Environment, Lightformer } from '@react-three/drei';

export default function Lights({ accent = '#f6c64a' }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} castShadow />
      <pointLight position={[-4, -2, 3]} intensity={18} color={accent} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color={accent} />
        <Lightformer form="ring" intensity={1.5} position={[0, -3, 4]} scale={3} color="#b98cff" />
      </Environment>
    </>
  );
}
