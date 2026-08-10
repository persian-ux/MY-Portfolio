import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Torus, Icosahedron, Octahedron } from "@react-three/drei";
import * as THREE from "three";
import { createCodeTexture } from "./codeTexture";

interface FloatingWorkspaceProps {
  reduced: boolean;
}

/**
 * The centerpiece 3D composition: a floating monitor with a "screen",
 * orbiting floating code panels, glowing rings, and abstract geometry.
 */
export function FloatingWorkspace({ reduced }: FloatingWorkspaceProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

  const screenTexture = useMemo(() => createCodeTexture("#7c5cff"), []);
  const panelTextureA = useMemo(() => createCodeTexture("#22d3ee"), []);
  const panelTextureB = useMemo(() => createCodeTexture("#ff6b9d"), []);

  useFrame((state, delta) => {
    if (reduced) return;
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.18;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.x += delta * 0.15;
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.08;
    if (ring2Ref.current) ring2Ref.current.rotation.y -= delta * 0.12;
    if (nodesRef.current) nodesRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Central monitor */}
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.25} floatIntensity={reduced ? 0 : 0.6}>
        <group position={[0, 0.3, 0]}>
          <RoundedBox args={[3.1, 1.9, 0.12]} radius={0.08} smoothness={4}>
            <meshStandardMaterial color="#101018" metalness={0.7} roughness={0.25} />
          </RoundedBox>
          <mesh position={[0, 0, 0.07]}>
            <planeGeometry args={[2.86, 1.68]} />
            <meshBasicMaterial map={screenTexture} toneMapped={false} />
          </mesh>
          {/* stand */}
          <mesh position={[0, -1.25, -0.1]}>
            <cylinderGeometry args={[0.06, 0.18, 0.9, 16]} />
            <meshStandardMaterial color="#1a1a26" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, -1.68, -0.1]}>
            <cylinderGeometry args={[0.55, 0.6, 0.06, 32]} />
            <meshStandardMaterial color="#1a1a26" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      </Float>

      {/* Floating code panels */}
      <Float speed={reduced ? 0 : 1.6} rotationIntensity={reduced ? 0 : 0.4} floatIntensity={reduced ? 0 : 1.1}>
        <mesh position={[-2.7, 0.9, -0.6]} rotation={[0.05, 0.5, -0.05]}>
          <planeGeometry args={[1.5, 0.95]} />
          <meshBasicMaterial map={panelTextureA} toneMapped={false} transparent opacity={0.95} />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.3} rotationIntensity={reduced ? 0 : 0.35} floatIntensity={reduced ? 0 : 0.9}>
        <mesh position={[2.6, -0.6, -0.4]} rotation={[-0.05, -0.45, 0.05]}>
          <planeGeometry args={[1.4, 0.9]} />
          <meshBasicMaterial map={panelTextureB} toneMapped={false} transparent opacity={0.95} />
        </mesh>
      </Float>

      {/* Glowing rings */}
      <Torus ref={ring1Ref} args={[2.6, 0.012, 16, 120]} rotation={[1.1, 0.4, 0]}>
        <meshBasicMaterial color="#7c5cff" toneMapped={false} transparent opacity={0.55} />
      </Torus>
      <Torus ref={ring2Ref} args={[3.15, 0.008, 16, 120]} rotation={[1.35, -0.2, 0]}>
        <meshBasicMaterial color="#22d3ee" toneMapped={false} transparent opacity={0.35} />
      </Torus>

      {/* Abstract geometry */}
      <Float speed={reduced ? 0 : 1.8} rotationIntensity={reduced ? 0 : 0.6} floatIntensity={reduced ? 0 : 1.2}>
        <Icosahedron args={[0.28, 0]} position={[-2.2, -1.3, 0.6]}>
          <meshStandardMaterial color="#7c5cff" emissive="#7c5cff" emissiveIntensity={0.6} wireframe />
        </Icosahedron>
      </Float>
      <Float speed={reduced ? 0 : 1.4} rotationIntensity={reduced ? 0 : 0.5} floatIntensity={reduced ? 0 : 1}>
        <Octahedron args={[0.22, 0]} position={[2.3, 1.5, 0.3]}>
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.7} />
        </Octahedron>
      </Float>

      {/* Orbiting tech nodes */}
      <group ref={nodesRef}>
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i / 5) * Math.PI * 2;
          const radius = 3.6;
          const colors = ["#7c5cff", "#22d3ee", "#ff6b9d", "#84cc16", "#f59e0b"];
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * radius, Math.sin(angle * 1.4) * 0.6, Math.sin(angle) * radius]}
            >
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshBasicMaterial color={colors[i]} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
