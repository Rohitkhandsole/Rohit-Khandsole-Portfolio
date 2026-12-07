import React, { useEffect, useRef, useState } from 'react';
import { Award, Calendar, Download, Eye, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATES, CertificateItem } from '../../data/certificates';
import { assetUrl } from '../../utils/assets';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface CertificationsProps {
  reducedMotion: boolean;
}

export const Certifications: React.FC<CertificationsProps> = ({ reducedMotion }) => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [previewCert]);

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & Simulations"
          subtitle="Five verified credential PDFs prepared as privacy-redacted public copies. Lightweight thumbnails load first; full PDFs load only when viewed or downloaded."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => (
            <MotionReveal
              key={cert.id}
              reducedMotion={reducedMotion}
              delay={idx * 0.06}
            >
              <article className="glass-panel group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition hover:border-cyan-500/45 hover:shadow-glow">
                <div>
                  {/* Lightweight Thumbnail */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                    <img
                      src={assetUrl(cert.thumbnailPath)}
                      alt={`${cert.title} certificate issued by ${cert.organization}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300 backdrop-blur">
                      <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      Public-Safe Copy
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                      {cert.credentialType}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-300">
                      {cert.organization}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                        {cert.completionDate}
                      </span>
                      {cert.duration && <span className="font-mono">· {cert.duration}</span>}
                    </div>

                    {cert.awardOrScore && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{cert.awardOrScore}</span>
                      </div>
                    )}

                    {cert.practicalTasks && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cert.practicalTasks.map((task) => (
                          <span
                            key={task}
                            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {task}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-slate-200/80 p-5 pt-4 dark:border-slate-800">
                  <p className="mb-3 text-[11px] text-slate-500 dark:text-slate-400">
                    {cert.privacyNote}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={assetUrl(cert.pdfPath)}
                      download={`${cert.id}.pdf`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Accessible Full-Screen PDF Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-[#0A1024] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <div>
                <h3 id="cert-modal-title" className="font-display text-base font-bold text-white sm:text-lg">
                  {previewCert.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {previewCert.organization} · {previewCert.completionDate}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={assetUrl(previewCert.pdfPath)}
                  download={`${previewCert.id}.pdf`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-cyan-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-950">
              <iframe
                src={assetUrl(previewCert.pdfPath)}
                title={`${previewCert.title} PDF Preview`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
