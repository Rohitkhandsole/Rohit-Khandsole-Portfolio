import React from 'react';
import { Briefcase, CheckCircle2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface AboutProps {
  reducedMotion: boolean;
}

export const About: React.FC<AboutProps> = ({ reducedMotion }) => {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Analytical Rigor Grounded in Business Context"
          subtitle="Combining commerce fundamentals, an MBA in Business Analytics, and practical Data Science & Business Analysis internships."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: RK Monogram Avatar + Value Propositions */}
          <MotionReveal reducedMotion={reducedMotion} className="min-w-0 lg:col-span-5 space-y-6">
            <div className="glass-panel gradient-border rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-5">
                {/* Custom RK Monogram Avatar (no synthetic photo) */}
                <div
                  className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-[#0A1024] via-[#111827] to-[#1e1b4b] shadow-glow"
                  role="img"
                  aria-label="Rohit Khandsole RK Monogram Avatar"
                >
                  <span className="font-display text-3xl font-bold tracking-tight text-white">
                    R
                    <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                      K
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#050816] bg-emerald-500 text-[10px] font-bold text-white"
                  >
                    ✓
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-cyan-600 dark:text-cyan-300">
                    {PROFILE.primaryTitle}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                      Pune, India
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GraduationCap className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                      MBA Business Analytics
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <div className="rounded-xl bg-slate-100/80 p-3 dark:bg-slate-900/70">
                  <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                    Career Level
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
                    Early-Career Professional
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100/80 p-3 dark:bg-slate-900/70">
                  <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                    Availability
                  </div>
                  <div className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {PROFILE.availability}
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Recruiter Value Box */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-cyan-500" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  What I Bring to Your Team
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {PROFILE.valueProps.map((prop) => (
                  <li key={prop.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {prop.title}:{' '}
                      </span>
                      {prop.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          {/* Right Column: Narrative & Four Expertise Cards */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <MotionReveal reducedMotion={reducedMotion} delay={0.08}>
              <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
                {PROFILE.aboutBackground.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {PROFILE.introduction[1]}
                </p>
              </div>
            </MotionReveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {PROFILE.expertiseCards.map((card, index) => {
                const isInterest = card.status === 'Core & Career Interest';
                return (
                  <MotionReveal
                    key={card.id}
                    reducedMotion={reducedMotion}
                    delay={0.1 + index * 0.06}
                  >
                    <div className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-5 transition hover:border-cyan-500/40 hover:shadow-glow">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {card.title}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                              isInterest
                                ? 'border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300'
                                : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {isInterest && <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />}
                            {isInterest ? 'Career Interest' : 'Demonstrated'}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-800">
                        {card.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
