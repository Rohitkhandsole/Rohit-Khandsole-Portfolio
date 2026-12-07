import React, { useCallback, useMemo, useState } from 'react';
import { BookOpen, Clock, ExternalLink, FileText, Github, Search } from 'lucide-react';
import {
  BRIEF_ONLY_PROJECTS,
  COMPLETED_PROJECTS,
  PROJECT_FILTER_CATEGORIES,
  ProjectCategory,
  ProjectItem,
} from '../../data/projects';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';
import { TiltCard } from '../common/TiltCard';
import { ProjectCoverGraphic } from './ProjectCoverGraphic';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  reducedMotion: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ reducedMotion }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filterList = useCallback(
    (items: ProjectItem[]) => {
      const q = searchQuery.trim().toLowerCase();
      return items.filter((p) => {
        const catMatch =
          selectedCategory === 'All Projects' || p.categories.includes(selectedCategory);
        const queryMatch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.objective.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q)) ||
          p.categories.some((c) => c.toLowerCase().includes(q));
        return catMatch && queryMatch;
      });
    },
    [selectedCategory, searchQuery]
  );

  const filteredCompleted = useMemo(() => filterList(COMPLETED_PROJECTS), [filterList]);

  const filteredBriefOnly = useMemo(() => filterList(BRIEF_ONLY_PROJECTS), [filterList]);

  const renderCard = (project: ProjectItem, idx: number) => (
    <MotionReveal
      key={project.id}
      reducedMotion={reducedMotion}
      delay={Math.min(idx * 0.05, 0.25)}
      className="h-full"
    >
      <TiltCard
        reducedMotion={reducedMotion}
        className="glass-panel group flex h-full flex-col rounded-2xl transition hover:border-cyan-500/45 hover:shadow-glow"
      >
        <ProjectCoverGraphic theme={project.coverTheme} title={project.title} />

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                  project.isBriefOnly
                    ? 'border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : project.githubUrl
                      ? 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                }`}
              >
                {project.isBriefOnly
                  ? 'Brief-Only Case Study'
                  : project.githubUrl
                    ? 'GitHub Verified'
                    : 'Documented Work'}
              </span>
              {project.repoUpdated && (
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {project.repoUpdated}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
              {project.subtitle}
            </p>
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.objective}
            </p>

            {project.specialNotice && (
              <p className="mt-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200">
                {project.specialNotice}
              </p>
            )}

            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {project.metrics.slice(0, 2).map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg bg-slate-100/80 px-2.5 py-1.5 dark:bg-slate-900/75"
                  >
                    <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {m.label}
                    </div>
                    <div className="font-display text-xs font-bold text-slate-900 dark:text-white">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Case Study</span>
              </button>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} GitHub repository`}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </MotionReveal>
  );

  return (
    <section
      id="projects"
      className="relative bg-slate-100/60 py-20 dark:bg-[#0A1024]/70 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Project Gallery"
          title="Verified Repositories & Analytics Case Studies"
          subtitle="Completed GitHub repositories and documented analytics projects are separated from training case studies whose implementation notebooks are still pending."
        />

        {/* Search and Category Filters */}
        <div className="mb-10 space-y-4">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">
              Search projects by title, stack, or objective
            </label>
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, models, or tools (e.g., Random Forest, Power BI)..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-700 shadow-sm dark:text-cyan-300'
                      : 'border-slate-200 bg-white/80 text-slate-700 hover:border-cyan-500/40 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Completed & Documented Projects */}
        <div>
          <div className="mb-5 flex items-center gap-2">
            <FileText className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Completed Repositories &amp; Documented Projects ({filteredCompleted.length})
            </h3>
          </div>

          {filteredCompleted.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCompleted.map((project, idx) => renderCard(project, idx))}
            </div>
          ) : (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No completed projects match the current filter and search query.
            </div>
          )}
        </div>

        {/* Brief-Only Training Case Studies */}
        <div className="mt-14 border-t border-slate-200/80 pt-12 dark:border-slate-800">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Training Case Studies — Implementation Evidence Pending ({filteredBriefOnly.length})
              </h3>
            </div>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Scoped objectives only; no unverified model scores claimed.
            </p>
          </div>

          {filteredBriefOnly.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredBriefOnly.map((project, idx) => renderCard(project, idx))}
            </div>
          ) : (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No brief-only case studies match the current filter and search query.
            </div>
          )}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
