"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function CityBuildings() {
  const groupRef = useRef<THREE.Group>(null);

  const buildingCount = typeof window !== "undefined" && window.innerWidth < 768 ? 30 : 60;
  const buildings = useMemo(() => {
    const items: { x: number; z: number; h: number; w: number; d: number; isGold: boolean; isWire: boolean }[] = [];
    for (let i = 0; i < buildingCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 9;
      items.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        h: 0.8 + Math.random() * 4.5,
        w: 0.25 + Math.random() * 0.55,
        d: 0.25 + Math.random() * 0.55,
        isGold: i % 7 === 0,
        isWire: i % 4 === 0,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial
            color={b.isGold ? "#C9993A" : "#1e2d4a"}
            transparent
            opacity={b.isWire ? 0.35 : b.isGold ? 0.85 : 0.6}
            wireframe={b.isWire}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = typeof window !== "undefined" && window.innerWidth < 768 ? 150 : 400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const goldColor = new THREE.Color("#C9993A");
    const blueColor = new THREE.Color("#3b5bdb");
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 28;
      const c = i % 5 === 0 ? goldColor : blueColor;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function GroundRing() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.06;
    }
  });
  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <ringGeometry args={[5, 6, 64]} />
      <meshStandardMaterial color="#C9993A" transparent opacity={0.08} side={THREE.DoubleSide} />
    </mesh>
  );
}

export default function ThreeScene() {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 5, 14], fov: 55 }}
        gl={{ antialias: !isMobile, alpha: true }}
        style={{ background: "transparent" }}
        dpr={isMobile ? 1 : [1, 1.5]}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 12, 5]} intensity={1.1} color="#C9993A" />
        <directionalLight position={[-8, 8, -5]} intensity={0.4} color="#3b5bdb" />
        <fog attach="fog" args={["#0C0F1A", 12, 32]} />
        <CityBuildings />
        <FloatingParticles />
        <GroundRing />
      </Canvas>
    </div>
  );
}
