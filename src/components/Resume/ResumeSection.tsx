import React, { useState } from 'react';
import { Download, ExternalLink, Eye, EyeOff, FileText, Printer } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { assetUrl } from '../../utils/assets';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface ResumeSectionProps {
  reducedMotion: boolean;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ reducedMotion }) => {
  const [showEmbeddedPdf, setShowEmbeddedPdf] = useState(false);
  const resumeHref = assetUrl(PROFILE.resumePath);

  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume & Recruiter Quick View"
          subtitle="Download the sanitized public resume PDF or print a clean recruiter profile directly from your browser."
        />

        <MotionReveal reducedMotion={reducedMotion}>
          <div className="glass-panel gradient-border rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-600 dark:text-cyan-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Rohit_Khandsole_Resume.pdf · Public-Safe Edition</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.fullName} — {PROFILE.primaryTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Summarizes MBA (Business Analytics), MK e-Tech Business Analyst internship,
                  Python/SQL/Machine Learning/Power BI stack, and project work. Private phone
                  numbers have been redacted from this public copy.
                </p>
              </div>

              <div className="no-print flex flex-wrap items-center gap-3">
                <a
                  href={resumeHref}
                  download="Rohit_Khandsole_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowEmbeddedPdf((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-500/20 dark:text-indigo-200"
                >
                  {showEmbeddedPdf ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      <span>Hide Preview</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>Preview PDF</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print Profile</span>
                </button>
              </div>
            </div>

            {showEmbeddedPdf && (
              <div className="no-print mt-6 overflow-hidden rounded-2xl border border-slate-300 bg-slate-950 dark:border-slate-700">
                <iframe
                  src={resumeHref}
                  title="Rohit Khandsole Resume PDF Preview"
                  className="h-[620px] w-full border-0"
                />
              </div>
            )}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
