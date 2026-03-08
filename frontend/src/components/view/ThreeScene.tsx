// src/components/view/ThreeScene.tsx
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Grid } from "@react-three/drei";
import Avatar from "./Avatar";

interface ThreeSceneProps {
  avatarUrl: string;
}

const ThreeScene = ({ avatarUrl }: ThreeSceneProps) => {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 2.5], fov: 50 }}
      shadows
      style={{ background: "transparent" }}
    >
      {/* Grid and Helpers */}
      <Grid
        position={[0, -0.8, 0]}
        infiniteGrid
        fadeDistance={10}
        fadeStrength={2}
        cellSize={0.5}
        sectionSize={2.5}
        sectionColor={"#555"}
        cellColor={"#444"}
        sectionThickness={1}
        cellThickness={0.5}
      />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-5, 5, -5]} intensity={0.5} />
      <Environment preset="city" />

      {/* The Avatar component will now handle its own loading state */}
      <Avatar avatarUrl={avatarUrl} />

      {/* Controls */}
      <OrbitControls
        target={[0, 1, 0]}
        maxPolarAngle={Math.PI / 2}
        minDistance={1.5}
        maxDistance={5}
      />
    </Canvas>
  );
};

export default ThreeScene;
