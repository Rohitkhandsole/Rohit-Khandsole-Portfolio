import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { DataSphere } from './DataSphere';
import { WebGLFallbackGraphic } from '../components/common/WebGLFallbackGraphic';

interface HeroSceneProps {
  paused?: boolean;
  isMobile?: boolean;
  theme?: 'dark' | 'light';
}

const HeroScene: React.FC<HeroSceneProps> = ({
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
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (contextLost) {
    return <WebGLFallbackGraphic variant="hero" theme={theme} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      aria-label="Interactive 3D Data Intelligence Sphere visualization"
    >
      <Canvas
        dpr={[1, isMobile ? 1.25 : 2]}
        camera={{ position: [0, 0.25, 5.4], fov: 45 }}
        frameloop={paused || !inView ? 'demand' : 'always'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ambientLight intensity={theme === 'dark' ? 0.6 : 0.9} />
        <directionalLight position={[4, 5, 5]} intensity={1.1} color="#00D9FF" />
        <pointLight position={[-4, -3, -2]} intensity={0.9} color="#6366F1" />
        <DataSphere paused={paused || !inView} isMobile={isMobile} theme={theme} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
