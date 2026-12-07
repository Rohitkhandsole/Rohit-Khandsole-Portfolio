import React, { useEffect, useState } from 'react';
import { Calendar, Code2, ExternalLink, GitBranch, Github, RefreshCw } from 'lucide-react';
import { GITHUB_FALLBACK_REPOS, GitHubRepoSummary } from '../../data/githubFallback';
import { PROFILE } from '../../data/profile';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface GitHubSectionProps {
  reducedMotion: boolean;
}

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  html_url: string;
  topics?: string[];
}

export const GitHubSection: React.FC<GitHubSectionProps> = ({ reducedMotion }) => {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(GITHUB_FALLBACK_REPOS);
  const [sourceMode, setSourceMode] = useState<'fallback' | 'live'>('fallback');
  const [loading, setLoading] = useState(false);

  const fetchRepos = async () => {
    setLoading(true);
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        'https://api.github.com/users/Rohitkhandsole/repos?sort=updated&per_page=10',
        {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        }
      );
      window.clearTimeout(timeout);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as GitHubApiRepo[];
      if (Array.isArray(data) && data.length > 0) {
        const fallbackByName = new Map(GITHUB_FALLBACK_REPOS.map((r) => [r.name, r]));
        const suppliedOrder = GITHUB_FALLBACK_REPOS.map((r) => r.name);
        const merged = data
          .filter((item) => fallbackByName.has(item.name))
          .sort((a, b) => suppliedOrder.indexOf(a.name) - suppliedOrder.indexOf(b.name))
          .map((item) => {
            const fb = fallbackByName.get(item.name)!;
            return {
              name: item.name,
              title: fb.title,
              description: item.description || fb.description,
              language: item.language || fb.language,
              updatedAt: item.updated_at ? item.updated_at.slice(0, 10) : fb.updatedAt,
              url: item.html_url || fb.url,
              highlights: item.topics && item.topics.length > 0 ? item.topics : fb.highlights,
            };
          });
        if (merged.length > 0) {
          setRepos(merged);
          setSourceMode('live');
        }
      }
    } catch {
      // Keep verified static fallback silently when offline or rate-limited
      setSourceMode('fallback');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  return (
    <section
      id="github"
      className="relative bg-slate-100/60 py-20 dark:bg-[#0A1024]/70 sm:py-24"
    >
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Open Source & Code"
            title="GitHub Repositories"
            subtitle="Public analytics, machine learning, and computer vision repositories with verified static fallback when offline."
          />

          <div className="mb-10 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-300">
              {sourceMode === 'live' ? 'Synced with GitHub REST API' : 'Verified Static Repository Snapshot'}
            </span>
            <button
              type="button"
              onClick={fetchRepos}
              disabled={loading}
              aria-label="Refresh GitHub repositories"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, idx) => (
            <MotionReveal
              key={repo.name}
              reducedMotion={reducedMotion}
              delay={idx * 0.05}
            >
              <article className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-500/45 hover:shadow-glow">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.name}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {repo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {repo.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Code2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                        {repo.language}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                        {repo.updatedAt}
                      </span>
                    </div>

                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-400"
                    >
                      <span>Source Code</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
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
