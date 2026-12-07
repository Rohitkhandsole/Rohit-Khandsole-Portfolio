import React, { Suspense, lazy, useState } from 'react';
import { Box, FolderGit2, Layers, Sparkles } from 'lucide-react';
import { CloudTechItem, SKILL_CATEGORIES, TECH_CLOUD_ITEMS } from '../../data/skills';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';
import { SceneErrorBoundary } from '../common/SceneErrorBoundary';
import { WebGLFallbackGraphic } from '../common/WebGLFallbackGraphic';
import { ThemeMode } from '../../hooks/useTheme';

const SkillCloud = lazy(() => import('../../scenes/SkillCloud'));

interface SkillsProps {
  theme: ThemeMode;
  shouldRender3D: boolean;
  onToggle3D: () => void;
  reducedMotion: boolean;
  isMobileViewport: boolean;
}

export const Skills: React.FC<SkillsProps> = ({
  theme,
  shouldRender3D,
  onToggle3D,
  reducedMotion,
  isMobileViewport,
}) => {
  const [selectedTech, setSelectedTech] = useState<CloudTechItem>(TECH_CLOUD_ITEMS[0]);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Analytical Stack & Technology Cloud"
          subtitle="Skills are organized by domain and documented project associations rather than arbitrary percentages."
        />

        {/* Interactive 3D Technology Cloud + Inspector */}
        <MotionReveal reducedMotion={reducedMotion}>
          <div className="glass-panel gradient-border mb-12 overflow-hidden rounded-3xl p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Interactive 3D Technology Cloud
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Drag to orbit, hover or focus any node, or select a technology chip below.
                </p>
              </div>
              <button
                type="button"
                onClick={onToggle3D}
                className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-xs text-slate-700 transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
              >
                <Box className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                {shouldRender3D ? 'Switch to 2D Grid' : 'Enable 3D Cloud'}
              </button>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="relative h-[300px] w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950/5 dark:border-slate-800 dark:bg-[#050816]/70 sm:h-[340px] lg:col-span-7">
                {shouldRender3D ? (
                  <SceneErrorBoundary
                    fallback={<WebGLFallbackGraphic variant="skills" theme={theme} />}
                  >
                    <Suspense fallback={<WebGLFallbackGraphic variant="skills" theme={theme} />}>
                      <SkillCloud
                        selectedId={selectedTech.id}
                        onSelect={setSelectedTech}
                        paused={reducedMotion}
                        isMobile={isMobileViewport}
                        theme={theme}
                      />
                    </Suspense>
                  </SceneErrorBoundary>
                ) : (
                  <WebGLFallbackGraphic variant="skills" theme={theme} />
                )}
              </div>

              {/* Active Technology Inspector */}
              <div className="min-w-0 lg:col-span-5 space-y-4">
                <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/5 p-5 dark:bg-slate-900/70">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      {selectedTech.category}
                    </span>
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: selectedTech.color }}
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {selectedTech.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedTech.summary}
                  </p>
                  <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      <FolderGit2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                      Documented Applications
                    </div>
                    <ul className="mt-2 space-y-1">
                      {selectedTech.projects.map((p) => (
                        <li
                          key={p}
                          className="text-xs font-medium text-slate-700 dark:text-slate-200"
                        >
                          • {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Accessible Keyboard Selector Bar */}
                <div
                  role="listbox"
                  aria-label="Select a technology to inspect"
                  className="flex flex-wrap gap-1.5"
                >
                  {TECH_CLOUD_ITEMS.map((item) => {
                    const active = item.id === selectedTech.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => setSelectedTech(item)}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition ${
                          active
                            ? 'border-cyan-400 bg-cyan-500/15 font-semibold text-cyan-700 dark:text-cyan-300'
                            : 'border-slate-200 bg-white/70 text-slate-700 hover:border-cyan-500/40 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Categorized Skill Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <MotionReveal
              key={category.id}
              reducedMotion={reducedMotion}
              delay={idx * 0.05}
            >
              <div
                className={`glass-panel flex h-full flex-col rounded-2xl p-6 ${
                  category.isLearningInterest
                    ? 'border-violet-500/35 bg-violet-500/5 dark:bg-violet-950/20'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {category.isLearningInterest ? (
                        <Sparkles className="h-4 w-4 text-violet-500" aria-hidden="true" />
                      ) : (
                        <Layers className="h-4 w-4 text-cyan-500" aria-hidden="true" />
                      )}
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>

                  {category.isLearningInterest && (
                    <span className="shrink-0 rounded-full border border-violet-500/35 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-violet-700 dark:text-violet-300">
                      Learning Interests
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      title={skill.context}
                      className="group relative rounded-xl border border-slate-200/90 bg-white/80 px-3 py-1.5 transition hover:border-cyan-500/50 dark:border-slate-700/80 dark:bg-slate-900/75"
                    >
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {skill.name}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">
                        {skill.context}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
