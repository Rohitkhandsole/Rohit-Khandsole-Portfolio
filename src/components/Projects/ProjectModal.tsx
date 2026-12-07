import React, { useEffect, useRef } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Github, Info, X } from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { ProjectCoverGraphic } from './ProjectCoverGraphic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0A1024]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white transition hover:bg-cyan-500 hover:text-slate-950"
        >
          <X className="h-4 w-4" />
        </button>

        <ProjectCoverGraphic theme={project.coverTheme} title={project.title} />

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold ${
                  project.isBriefOnly
                    ? 'border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {project.status}
              </span>
              {project.repoUpdated && (
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Updated {project.repoUpdated}
                </span>
              )}
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-300">
              {project.subtitle}
            </p>
          </div>

          {project.specialNotice && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.specialNotice}</span>
            </div>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <div className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Business Problem
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.businessProblem}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 p-4 dark:border-slate-800">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Project Objective
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.objective}
              </p>
            </div>
          </div>

          {project.datasetOverview && (
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                <Info className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                Dataset Overview
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.datasetOverview}
              </p>
            </div>
          )}

          <div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Methodology &amp; Engineering Decisions
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.methodology.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Documented Findings &amp; Results
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.findings.map((finding) => (
                <li
                  key={finding}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Illustrative Power BI Preview for Customer Behavior Analysis */}
          {project.hasIllustrativeDashboard && (
            <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-5 text-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-white">
                  Customer Segment &amp; CLV Dashboard Layout
                </span>
                <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">
                  Illustrative Preview (Original PBIX Screenshot Unavailable)
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                  <div className="font-mono text-[10px] text-slate-400">Records Cleaned</div>
                  <div className="mt-1 font-display text-lg font-bold text-cyan-300">4,000+</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                  <div className="font-mono text-[10px] text-slate-400">Primary Views</div>
                  <div className="mt-1 font-display text-lg font-bold text-indigo-300">Segments &amp; CLV</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                  <div className="font-mono text-[10px] text-slate-400">Modeling Layer</div>
                  <div className="mt-1 font-display text-lg font-bold text-emerald-300">SQL + DAX</div>
                </div>
              </div>
            </div>
          )}

          <div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Scope &amp; Limitations
            </h4>
            <ul className="mt-2 space-y-1.5">
              {project.limitations.map((lim) => (
                <li
                  key={lim}
                  className="text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  • {lim}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
