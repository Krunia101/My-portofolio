"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function DistortedBall() {
  const meshRef = useRef<THREE.Mesh>(null!);

  // animasi rotasi
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = t / 4;
    meshRef.current.rotation.x = Math.sin(t / 6) / 3;
  });

  return (
    <Sphere ref={meshRef} args={[1, 120, 200]} scale={2.5}>
      <MeshDistortMaterial
        color="#D9083C"
        distort={0.35}
        speed={1.5}
        roughness={0.2}
        metalness={0.6}
        transmission={1}
        thickness={0.25}
        envMapIntensity={1.2}
      />
    </Sphere>
  );
}

export default function AnimatedSphere() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 3.5] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          <DistortedBall />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
