import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CloudTechItem, TECH_CLOUD_ITEMS } from '../data/skills';
import { WebGLFallbackGraphic } from '../components/common/WebGLFallbackGraphic';

interface SkillCloudProps {
  selectedId: string;
  onSelect: (item: CloudTechItem) => void;
  paused?: boolean;
  isMobile?: boolean;
  theme?: 'dark' | 'light';
}

interface CloudInnerProps {
  selectedId: string;
  onSelect: (item: CloudTechItem) => void;
  paused: boolean;
  theme: 'dark' | 'light';
}

const SkillCloudInner: React.FC<CloudInnerProps> = ({
  selectedId,
  onSelect,
  paused,
  theme,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const positions = useMemo(() => {
    const n = TECH_CLOUD_ITEMS.length;
    const phi = Math.PI * (3 - Math.sqrt(5));
    const radius = 2.45;
    return TECH_CLOUD_ITEMS.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      return new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius * 0.9,
        Math.sin(theta) * r * radius
      );
    });
  }, []);

  const links = useMemo(() => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        if (positions[i].distanceTo(positions[j]) < 2.65) {
          pairs.push([positions[i], positions[j]]);
        }
      }
    }
    return pairs;
  }, [positions]);

  useFrame((_, delta) => {
    if (paused || hoveredId) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Subtle central wireframe reference */}
      <mesh>
        <sphereGeometry args={[2.15, 16, 16]} />
        <meshBasicMaterial
          color={theme === 'dark' ? '#6366F1' : '#4F46E5'}
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {links.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[a, b]}
          color={theme === 'dark' ? '#38BDF8' : '#6366F1'}
          transparent
          opacity={0.16}
          lineWidth={0.75}
        />
      ))}

      {TECH_CLOUD_ITEMS.map((item, idx) => {
        const pos = positions[idx];
        const isSelected = item.id === selectedId;
        const isHovered = item.id === hoveredId;

        return (
          <group key={item.id} position={pos}>
            <mesh>
              <sphereGeometry args={[isSelected ? 0.13 : 0.09, 16, 16]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={isSelected || isHovered ? 0.9 : 0.4}
              />
            </mesh>
            <Html center distanceFactor={7.5} zIndexRange={[10, 0]}>
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  aria-label={`${item.name} — ${item.category}. ${item.summary}`}
                  onClick={() => onSelect(item)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => {
                    setHoveredId(item.id);
                    onSelect(item);
                  }}
                  onBlur={() => setHoveredId(null)}
                  className={`whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium shadow-md backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? 'scale-110 border-cyan-400 bg-slate-950/90 text-cyan-300 shadow-glow'
                      : theme === 'dark'
                        ? 'border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-cyan-400/70 hover:text-cyan-200'
                        : 'border-slate-300 bg-white/90 text-slate-800 hover:border-indigo-500 hover:text-indigo-700'
                  }`}
                >
                  {item.name}
                </button>
                {isHovered && (
                  <div
                    role="tooltip"
                    className="pointer-events-none mt-1.5 w-48 rounded-lg border border-cyan-500/30 bg-slate-950/95 p-2 text-left text-[10px] leading-snug text-slate-200 shadow-xl"
                  >
                    <p className="font-semibold text-cyan-300">{item.category}</p>
                    <p className="mt-0.5 text-slate-300">{item.summary}</p>
                  </div>
                )}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};

const SkillCloud: React.FC<SkillCloudProps> = ({
  selectedId,
  onSelect,
  paused = false,
  isMobile = false,
  theme = 'dark',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (contextLost) {
    return <WebGLFallbackGraphic variant="skills" theme={theme} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      aria-label="Interactive 3D Technology Cloud"
    >
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        frameloop={paused || !inView ? 'demand' : 'always'}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00D9FF" />
        <pointLight position={[-5, -4, -3]} intensity={0.8} color="#6366F1" />
        <SkillCloudInner
          selectedId={selectedId}
          onSelect={onSelect}
          paused={paused || !inView}
          theme={theme}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.65}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
};

export default SkillCloud;
