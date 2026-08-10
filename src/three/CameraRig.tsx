import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface CameraRigProps {
  reduced: boolean;
}

/**
 * Subtly parallaxes the camera based on pointer position for a
 * premium "reactive" feel, without being distracting.
 */
export function CameraRig({ reduced }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    if (reduced) {
      camera.position.lerp(new THREE.Vector3(0, 0, 8), 0.05);
      camera.lookAt(target.current);
      return;
    }
    const x = pointer.x * 0.6;
    const y = pointer.y * 0.35;
    camera.position.x += (x - camera.position.x) * 0.03;
    camera.position.y += (y - camera.position.y) * 0.03;
    camera.position.z += (8 - camera.position.z) * 0.03;
    camera.lookAt(target.current);
  });

  return null;
}
