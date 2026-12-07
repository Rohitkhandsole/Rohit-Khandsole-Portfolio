import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, Box, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';
import { assetUrl } from '../../utils/assets';
import { AnimatedCounter } from '../common/MotionReveal';
import { SceneErrorBoundary } from '../common/SceneErrorBoundary';
import { WebGLFallbackGraphic } from '../common/WebGLFallbackGraphic';
import { ThemeMode } from '../../hooks/useTheme';

const HeroScene = lazy(() => import('../../scenes/HeroScene'));

interface HeroProps {
  theme: ThemeMode;
  shouldRender3D: boolean;
  onToggle3D: () => void;
  reducedMotion: boolean;
  isMobileViewport: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  theme,
  shouldRender3D,
  onToggle3D,
  reducedMotion,
  isMobileViewport,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.animatedRoles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-grid-light bg-[size:44px_44px] py-12 dark:bg-grid-dark sm:py-16 lg:py-20"
    >
      {/* Subtle radial atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-600/15"
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Core Textual Identity */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!reducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE.availability}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 font-mono text-xs text-slate-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <p className="mt-6 font-mono text-sm font-medium uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Hello, I&apos;m
            </p>

            <h1 className="mt-1.5 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              ROHIT KHANDSOLE
            </h1>

            {/* Animated Role Switcher */}
            <div className="mt-3 flex min-h-[2.25rem] items-center gap-2 text-lg font-semibold sm:text-xl">
              <span className="text-slate-500 dark:text-slate-400">Focus:</span>
              {reducedMotion ? (
                <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-400 dark:to-indigo-400">
                  {PROFILE.animatedRoles.join(' · ')}
                </span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.animatedRoles[roleIndex]}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="text-cyan-600 dark:text-cyan-300"
                  >
                    {PROFILE.animatedRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>

            <p className="mt-4 max-w-2xl font-display text-xl font-semibold leading-snug text-slate-800 dark:text-slate-100 sm:text-2xl">
              {PROFILE.heroHeadline}
            </p>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-300 sm:text-sm">
              {PROFILE.secondaryTagline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {PROFILE.introduction[0]}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={assetUrl(PROFILE.resumePath)}
                download="Rohit_Khandsole_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/60 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-500/20 dark:text-indigo-200"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links + Roles of Interest */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.email}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Target Roles:
              </span>
              {PROFILE.additionalRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-slate-200/90 bg-slate-100/80 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Data Intelligence Sphere */}
          <div className="min-w-0 lg:col-span-5">
            <div className="glass-panel gradient-border relative h-[320px] w-full overflow-hidden rounded-3xl sm:h-[390px] lg:h-[440px]">
              <div className="absolute left-4 top-3.5 z-10 flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-mono text-[11px] text-slate-700 backdrop-blur dark:border-slate-700/80 dark:bg-slate-950/75 dark:text-slate-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
                Data Intelligence Sphere
              </div>

              <button
                type="button"
                onClick={onToggle3D}
                className="no-print absolute right-3.5 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 backdrop-blur transition hover:border-cyan-400 dark:border-slate-700/80 dark:bg-slate-950/75 dark:text-slate-300"
                aria-label={shouldRender3D ? 'Switch 3D sphere to 2D static mode' : 'Enable interactive 3D sphere'}
              >
                <Box className="h-3 w-3 text-cyan-500" aria-hidden="true" />
                {shouldRender3D ? '2D View' : '3D View'}
              </button>

              {shouldRender3D ? (
                <SceneErrorBoundary fallback={<WebGLFallbackGraphic variant="hero" theme={theme} />}>
                  <Suspense fallback={<WebGLFallbackGraphic variant="hero" theme={theme} />}>
                    <HeroScene
                      paused={reducedMotion}
                      isMobile={isMobileViewport}
                      theme={theme}
                    />
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                <WebGLFallbackGraphic variant="hero" theme={theme} />
              )}

              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span>Move pointer to tilt</span>
                <span className="text-emerald-600 dark:text-emerald-400">Analytics Workspace</span>
              </div>
            </div>
          </div>
        </div>

        {/* Factual Profile Highlights Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.id}
              className="glass-panel rounded-2xl p-4 transition hover:border-cyan-500/40"
            >
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                <AnimatedCounter
                  value={item.value}
                  decimals={item.decimals}
                  suffix={item.suffix}
                  reducedMotion={reducedMotion}
                />
              </div>
              <div className="mt-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 sm:text-sm">
                {item.label}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
