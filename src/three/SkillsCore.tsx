import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Torus, Icosahedron } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function Core() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const reduced = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (reduced) return;
    const t = state.clock.getElapsedTime();
    if (coreRef.current) coreRef.current.rotation.y = t * 0.15;
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.2;
    if (ringBRef.current) ringBRef.current.rotation.x += delta * 0.15;
  });

  return (
    <group>
      <Icosahedron ref={coreRef} args={[1.15, 2]}>
        <MeshDistortMaterial
          color="#7c5cff"
          emissive="#4c2fd6"
          emissiveIntensity={0.6}
          distort={0.35}
          speed={1.4}
          roughness={0.25}
          metalness={0.4}
        />
      </Icosahedron>
      <Torus ref={ringARef} args={[1.7, 0.01, 16, 100]} rotation={[1.2, 0.3, 0]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} toneMapped={false} />
      </Torus>
      <Torus ref={ringBRef} args={[2.05, 0.006, 16, 100]} rotation={[0.9, -0.4, 0.3]}>
        <meshBasicMaterial color="#ff6b9d" transparent opacity={0.3} toneMapped={false} />
      </Torus>
    </group>
  );
}

export function SkillsCore() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 2, 4]} intensity={30} color="#7c5cff" />
      <pointLight position={[-3, -2, 2]} intensity={18} color="#22d3ee" />
      <Suspense fallback={null}>
        <Core />
      </Suspense>
    </Canvas>
  );
}
