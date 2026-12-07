import { useEffect, useState } from 'react';

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useMotionPrefs() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [animationsPaused, setAnimationsPaused] = useState<boolean>(false);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [forceFallback3D, setForceFallback3D] = useState<boolean>(false);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const effectiveReducedMotion = prefersReducedMotion || animationsPaused;

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', effectiveReducedMotion);
  }, [effectiveReducedMotion]);

  return {
    prefersReducedMotion,
    animationsPaused,
    setAnimationsPaused,
    toggleAnimationsPaused: () => setAnimationsPaused((p) => !p),
    effectiveReducedMotion,
    webglSupported,
    forceFallback3D,
    setForceFallback3D,
    toggleFallback3D: () => setForceFallback3D((p) => !p),
    shouldRender3D: webglSupported && !forceFallback3D,
    isMobileViewport,
  };
}
