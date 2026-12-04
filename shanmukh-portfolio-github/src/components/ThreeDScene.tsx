"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  compact?: boolean;
}

function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const royal = new THREE.Color("#3B82F6");
    const hyacinth = new THREE.Color("#8B5CF6");
    const white = new THREE.Color("#FFFFFF");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 3.5 + ((i * 73) % 100) * 0.095;
      const theta = (i * 2.399963) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * ((i + 0.5) / count)));

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
      pos[i3 + 2] = radius * Math.cos(phi) - 2.2;

      const mixFactor = (i % 10) / 10;
      const chosen =
        i % 7 === 0
          ? white
          : royal.clone().lerp(hyacinth, mixFactor);

      col[i3] = chosen.r;
      col[i3 + 1] = chosen.g;
      col[i3 + 2] = chosen.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  const spriteTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.75)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.03;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.14,
      0.04
    );
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -state.pointer.x * 0.12,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        map={spriteTexture ?? undefined}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function DirectorSculpture({ compact }: { compact?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      (compact ? 0.4 : 2.15) + state.pointer.x * 0.35,
      0.04
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      (compact ? 0.7 : 0.15) + state.pointer.y * 0.25,
      0.04
    );

    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.18;
      innerRef.current.rotation.z += delta * 0.1;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.22;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.16;
    }
  });

  const scale = compact ? 0.72 : 1;

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.5}>
      <group
        ref={groupRef}
        position={[compact ? 0.4 : 2.15, compact ? 0.7 : 0.15, -1.2]}
        scale={scale}
      >
        {/* Sculptural AI Neural Knot */}
        <mesh>
          <torusKnotGeometry args={[1.15, 0.28, 128, 24, 2, 3]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#1D4ED8"
            emissiveIntensity={0.7}
            roughness={0.25}
            metalness={0.85}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Inner Geometric Core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.9}
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* Cinematic Aperture Light Trails */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.012, 16, 120]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.55} />
        </mesh>
        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.4, -0.4, 0.5]}>
          <torusGeometry args={[2.35, 0.01, 16, 120]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ThreeDScene({ compact = false }: SceneProps) {
  return (
    <Canvas
      dpr={compact ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#3B82F6" />
      <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#8B5CF6" />
      <pointLight position={[2, 1, 3]} intensity={1.8} color="#3B82F6" />

      <ParticleField count={compact ? 260 : 720} />
      <DirectorSculpture compact={compact} />
    </Canvas>
  );
}
