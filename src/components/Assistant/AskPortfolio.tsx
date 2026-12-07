import React, { useState } from 'react';
import { MessageSquareCode, Send, X } from 'lucide-react';
import { answerPortfolioQuestion } from '../../utils/portfolioQa';

interface QAEntry {
  question: string;
  answer: string;
}

const SAMPLE_QUESTIONS = [
  "What are Rohit's technical skills?",
  'What is his educational background?',
  'What internships has he completed?',
  'Which machine learning projects has he worked on?',
  'How can I download his resume?',
  'How can I contact him?',
];

export const AskPortfolio: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<QAEntry[]>([
    {
      question: 'Welcome',
      answer:
        "Ask about Rohit's verified skills, MBA & B.Com education, internships, ML projects, certificates, resume, or contact details. (Local rule-based lookup — no external AI API.)",
    },
  ]);

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const answer = answerPortfolioQuestion(trimmed);
    setHistory((prev) => [...prev, { question: trimmed, answer }]);
    setInput('');
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Ask My Portfolio assistant"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-[#0A1024] px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition hover:scale-105"
        >
          <MessageSquareCode className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <span>Ask My Portfolio</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Ask My Portfolio — Rule-Based Assistant"
          className="flex w-[330px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0A1024] text-slate-100 shadow-2xl sm:w-[370px]"
        >
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <div>
              <div className="font-display text-sm font-bold text-white">Ask My Portfolio</div>
              <div className="font-mono text-[10px] text-cyan-300">
                Local rule-based lookup · Verified facts only
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask My Portfolio"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 space-y-3 overflow-y-auto p-4 text-xs">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                {idx > 0 && (
                  <div className="ml-auto max-w-[85%] rounded-xl bg-cyan-500/20 px-3 py-2 text-right text-cyan-100">
                    {item.question}
                  </div>
                )}
                <div className="max-w-[92%] rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 leading-relaxed text-slate-200">
                  {item.answer}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 px-3 py-2">
            <div className="mb-2 flex flex-wrap gap-1">
              {SAMPLE_QUESTIONS.slice(0, 3).map((sq) => (
                <button
                  key={sq}
                  type="button"
                  onClick={() => ask(sq)}
                  className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[10px] text-slate-300 hover:border-cyan-400 hover:text-cyan-200"
                >
                  {sq}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex gap-2"
            >
              <label htmlFor="portfolio-qa-input" className="sr-only">
                Ask a question about Rohit Khandsole
              </label>
              <input
                id="portfolio-qa-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, MBA, projects..."
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit portfolio question"
                className="inline-flex items-center justify-center rounded-lg bg-cyan-500 px-2.5 py-1.5 text-slate-950 hover:bg-cyan-400"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
