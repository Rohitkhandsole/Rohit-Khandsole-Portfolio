import React from 'react';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface EducationProps {
  reducedMotion: boolean;
}

export const Education: React.FC<EducationProps> = ({ reducedMotion }) => {
  return (
    <section
      id="education"
      className="relative bg-slate-100/60 py-20 dark:bg-[#0A1024]/70 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="Interdisciplinary commerce and postgraduate business analytics training."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <MotionReveal
              key={edu.id}
              reducedMotion={reducedMotion}
              delay={idx * 0.08}
            >
              <article className="glass-panel gradient-border flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/35 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  {edu.specialization && (
                    <p className="mt-1 text-sm font-semibold text-cyan-600 dark:text-cyan-300">
                      Specialization: {edu.specialization}
                    </p>
                  )}
                  <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                    Completion: {edu.completion}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Core Focus Areas
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-300"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
