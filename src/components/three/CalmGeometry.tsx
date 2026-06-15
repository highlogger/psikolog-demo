"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import * as THREE from "three";

function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);

  const shapes = useMemo(() => {
    const items = [];
    for (let i = 0; i < 12; i++) {
      const radius = 2.5 + Math.random() * 4;
      const angle = (i / 12) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (Math.random() - 0.5) * 3;
      const size = 0.08 + Math.random() * 0.2;
      const speed = 0.3 + Math.random() * 0.7;
      items.push({ x, y, z, size, speed, offset: Math.random() * Math.PI * 2 });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <Float
          key={i}
          speed={shape.speed}
          rotationIntensity={0.3}
          floatIntensity={0.5}
        >
          <Sphere
            args={[shape.size, 16, 16]}
            position={[shape.x, shape.y, shape.z]}
          >
            <meshStandardMaterial
              color={`hsl(${120 + i * 8}, 30%, ${55 + i * 2}%)`}
              roughness={0.4}
              metalness={0.1}
              transparent
              opacity={0.5 + (i % 3) * 0.15}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

function SoftLight() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#e8f5e9" />
      <pointLight position={[-3, -2, -3]} intensity={0.4} color="#c8e6c9" />
    </>
  );
}

export function CalmGeometry() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-50">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <SoftLight />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
