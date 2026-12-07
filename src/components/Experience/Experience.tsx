import React from 'react';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface ExperienceProps {
  reducedMotion: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ reducedMotion }) => {
  return (
    <section
      id="experience"
      className="relative bg-slate-100/60 py-20 dark:bg-[#0A1024]/70 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Internship Timeline"
          subtitle="Hands-on experience across data science preprocessing, exploratory analysis, predictive modeling, requirements gathering, and stakeholder reporting."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Animated Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-0.5 bg-gradient-to-b from-cyan-400 via-indigo-500 to-violet-500/40 sm:left-6"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <MotionReveal
                key={exp.id}
                reducedMotion={reducedMotion}
                delay={idx * 0.1}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-2 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-white dark:bg-[#050816] sm:left-3.5 sm:h-5 sm:w-5"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </span>

                <article className="glass-panel gradient-border rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                        {exp.type}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                        {exp.position}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-300">
                        <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-xs text-slate-600 dark:text-slate-300 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-800 dark:text-slate-100">
                        <Calendar className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                        {exp.duration}
                      </span>
                      {exp.durationNote && (
                        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {exp.durationNote}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
