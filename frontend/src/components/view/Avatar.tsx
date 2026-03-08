"use client";
import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";

interface AvatarProps {
  avatarUrl: string;
}

const Avatar = ({ avatarUrl }: AvatarProps) => {
  // By not destructuring the result, we avoid triggering React Suspense
  const gltf = useGLTF(avatarUrl);

  useEffect(() => {
    // Check if the scene exists before traversing it
    if (gltf.scene) {
      gltf.scene.traverse((child) => {
        if (child.isObject3D) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }
  }, [gltf.scene]);

  // If the model is not yet loaded, the scene will be null.
  // We return null to render nothing until it's ready.
  if (!gltf.scene) {
    return null;
  }

  return <primitive object={gltf.scene} position={[0, -0.8, 0]} dispose={null} />;
};

export default Avatar;

// Preload the default model so it appears faster on initial load.
useGLTF.preload("/models/avatar_default.glb");