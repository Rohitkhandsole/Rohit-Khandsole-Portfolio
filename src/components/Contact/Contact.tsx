import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Info, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface ContactProps {
  reducedMotion: boolean;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ reducedMotion }) => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please provide a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (contactEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Endpoint rejected request');
        setStatusMessage('Your inquiry was submitted to the configured contact endpoint.');
        setForm({ name: '', email: '', company: '', subject: '', message: '' });
      } catch {
        setStatusMessage(
          'Could not reach the configured contact service. You can email rohitkhandsole@gmail.com directly.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Static deployment flow: open visitor's email client transparently
    const bodyLines = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      '',
      form.message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setStatusMessage(
      `Opening your default email application addressed to ${PROFILE.email}. If no email app opened, please copy the email address above.`
    );
  };

  return (
    <section
      id="contact"
      className="relative bg-slate-100/60 py-20 dark:bg-[#0A1024]/70 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Get In Touch"
          title={PROFILE.contact.heading}
          subtitle={PROFILE.contact.supportingText}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <MotionReveal reducedMotion={reducedMotion} className="min-w-0 lg:col-span-5 space-y-5">
            <div className="glass-panel gradient-border rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Direct Contact Details
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {PROFILE.availabilityDetail}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-5 w-5 shrink-0 text-cyan-500" aria-hidden="true" />
                    <div className="truncate">
                      <div className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                        Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="truncate text-sm font-semibold text-slate-900 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                  <MapPin className="h-5 w-5 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-cyan-500" aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                      GitHub
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Contact Form Column */}
          <MotionReveal reducedMotion={reducedMotion} delay={0.08} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start gap-2.5 rounded-2xl border border-cyan-500/25 bg-cyan-500/10 p-3.5 text-xs text-slate-700 dark:text-slate-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" aria-hidden="true" />
                <span>
                  {contactEndpoint
                    ? 'Submissions are sent to the configured contact endpoint.'
                    : 'Static portfolio mode: submitting this form validates your inputs and opens your email client pre-addressed to rohitkhandsole@gmail.com.'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Company Name
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                    placeholder="Organization (optional)"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Subject <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    aria-invalid={Boolean(errors.subject)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                    placeholder="Role or opportunity inquiry"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                  placeholder="Share details about the analytics role, team, or collaboration..."
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-3 text-xs text-cyan-800 dark:text-cyan-200"
                >
                  {statusMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{contactEndpoint ? 'Send Inquiry' : 'Compose Email'}</span>
              </button>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
