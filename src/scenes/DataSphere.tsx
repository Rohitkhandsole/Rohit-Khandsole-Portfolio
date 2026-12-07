import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

interface DataSphereProps {
  paused?: boolean;
  isMobile?: boolean;
  theme?: 'dark' | 'light';
}

export const DataSphere: React.FC<DataSphereProps> = ({
  paused = false,
  isMobile = false,
  theme = 'dark',
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const barsRef = useRef<THREE.Group>(null);

  const particleCount = isMobile ? 90 : 220;

  const { nodes, edges } = useMemo(() => {
    const count = isMobile ? 16 : 26;
    const pts: THREE.Vector3[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));
    const radius = 1.65;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
    }

    const linePairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.38) {
          linePairs.push([pts[i], pts[j]]);
        }
      }
    }
    return { nodes: pts, edges: linePairs };
  }, [isMobile]);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 * 5;
      const dist = 2.0 + ((i * 37) % 100) / 85;
      const y = (((i * 53) % 100) / 100 - 0.5) * 2.4;
      arr[i * 3] = Math.cos(angle) * dist;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * dist;
    }
    return arr;
  }, [particleCount]);

  const barConfigs = useMemo(
    () => [
      { pos: [1.9, -0.8, 0.7] as [number, number, number], height: 0.48, color: '#00D9FF' },
      { pos: [2.1, -0.7, 0.7] as [number, number, number], height: 0.72, color: '#6366F1' },
      { pos: [2.3, -0.6, 0.7] as [number, number, number], height: 0.92, color: '#10B981' },
      { pos: [-2.05, 0.65, -0.5] as [number, number, number], height: 0.55, color: '#8B5CF6' },
      { pos: [-1.85, 0.78, -0.5] as [number, number, number], height: 0.82, color: '#00D9FF' },
    ],
    []
  );

  useFrame((state, delta) => {
    if (paused) return;
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      // Subtle mouse-responsive tilt
      const targetX = state.pointer.y * 0.22;
      const targetZ = -state.pointer.x * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.05);
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = t * 0.35;
      innerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.3;
    }

    if (barsRef.current) {
      barsRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
  });

  const primaryCyan = theme === 'dark' ? '#00D9FF' : '#0284C7';
  const secondaryIndigo = theme === 'dark' ? '#6366F1' : '#4F46E5';

  return (
    <group ref={groupRef}>
      {/* Central holographic core */}
      <mesh>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color={secondaryIndigo}
          wireframe
          transparent
          opacity={theme === 'dark' ? 0.55 : 0.45}
          emissive={primaryCyan}
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.56, 24, 24]} />
        <meshStandardMaterial
          color={primaryCyan}
          transparent
          opacity={theme === 'dark' ? 0.24 : 0.18}
          emissive={primaryCyan}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Outer orbital ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.05, 0.015, 16, 80]} />
        <meshBasicMaterial color={primaryCyan} transparent opacity={0.45} />
      </mesh>

      {/* Geometric wireframe outer shell */}
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color={primaryCyan} wireframe transparent opacity={0.14} />
      </mesh>

      {/* Connected neural-network nodes */}
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 4 === 0 ? 0.055 : 0.036, 12, 12]} />
          <meshStandardMaterial
            color={idx % 3 === 0 ? '#10B981' : idx % 2 === 0 ? primaryCyan : '#8B5CF6'}
            emissive={idx % 2 === 0 ? primaryCyan : secondaryIndigo}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Subtle glowing connection lines */}
      {edges.map(([start, end], idx) => (
        <Line
          key={idx}
          points={[start, end]}
          color={idx % 2 === 0 ? primaryCyan : secondaryIndigo}
          lineWidth={0.8}
          transparent
          opacity={theme === 'dark' ? 0.28 : 0.22}
        />
      ))}

      {/* Orbiting data particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.042 : 0.035}
          color={primaryCyan}
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>

      {/* Floating 3D bar chart clusters */}
      <group ref={barsRef}>
        {barConfigs.map((bar, idx) => (
          <mesh key={idx} position={bar.pos}>
            <boxGeometry args={[0.13, bar.height, 0.13]} />
            <meshStandardMaterial
              color={bar.color}
              emissive={bar.color}
              emissiveIntensity={0.45}
              transparent
              opacity={0.88}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
