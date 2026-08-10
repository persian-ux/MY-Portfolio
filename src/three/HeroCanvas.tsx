import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { FloatingWorkspace } from "./FloatingWorkspace";
import { ParticleField } from "./ParticleField";
import { CameraRig } from "./CameraRig";
import { useIsMobile } from "../hooks/useIsMobile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function HeroCanvas() {
  const isMobile = useIsMobile(768);
  const reducedMotion = usePrefersReducedMotion();
  const reduced = reducedMotion;

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={isMobile ? [1, 1.3] : [1, 1.8]}
      camera={{ position: [0, 0, 8], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      aria-hidden="true"
    >
      <color attach="background" args={["#05050a"]} />
      <fog attach="fog" args={["#05050a", 8, 20]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#7c5cff" />
      <pointLight position={[-4, -2, 3]} intensity={25} color="#22d3ee" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} color="#ffffff" />

      <Suspense fallback={null}>
        <FloatingWorkspace reduced={reduced} />
        <ParticleField count={isMobile ? 180 : 550} reduced={reduced} />
      </Suspense>

      <CameraRig reduced={reduced} />

      {!isMobile && !reduced && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={0.65} mipmapBlur />
          <Vignette eskil={false} offset={0.15} darkness={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
