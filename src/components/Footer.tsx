import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-[#050816]">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {PROFILE.fullName} · {PROFILE.primaryTitle}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {PROFILE.location} · Built with React, TypeScript, Tailwind CSS &amp; Three.js
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rohit Khandsole GitHub"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rohit Khandsole LinkedIn"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Rohit Khandsole"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
