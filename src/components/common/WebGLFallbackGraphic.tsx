import React from 'react';

interface FallbackProps {
  variant: 'hero' | 'skills';
  theme?: 'dark' | 'light';
}

export const WebGLFallbackGraphic: React.FC<FallbackProps> = ({ variant, theme = 'dark' }) => {
  const strokeMain = theme === 'dark' ? '#00D9FF' : '#0284C7';
  const strokeSec = theme === 'dark' ? '#6366F1' : '#4F46E5';

  if (variant === 'hero') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-indigo-500/5 to-violet-500/10 p-6"
        role="img"
        aria-label="Data Intelligence Sphere illustration"
      >
        <svg viewBox="0 0 360 360" className="h-full max-h-[340px] w-full">
          <defs>
            <radialGradient id="sphereGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={strokeMain} stopOpacity="0.35" />
              <stop offset="65%" stopColor={strokeSec} stopOpacity="0.12" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="180" r="145" fill="url(#sphereGlow)" />
          <circle cx="180" cy="180" r="115" fill="none" stroke={strokeMain} strokeOpacity="0.35" strokeDasharray="4 6" />
          <circle cx="180" cy="180" r="82" fill="none" stroke={strokeSec} strokeOpacity="0.45" />
          <ellipse cx="180" cy="180" rx="115" ry="42" fill="none" stroke={strokeMain} strokeOpacity="0.35" transform="rotate(-22 180 180)" />
          <ellipse cx="180" cy="180" rx="115" ry="42" fill="none" stroke={strokeSec} strokeOpacity="0.35" transform="rotate(28 180 180)" />
          {/* Connected neural nodes */}
          {[
            [180, 70],
            [270, 130],
            [250, 240],
            [110, 240],
            [90, 130],
            [180, 180],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1="180" y1="180" x2={cx} y2={cy} stroke={strokeMain} strokeOpacity="0.35" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r={idx === 5 ? 8 : 5} fill={idx % 2 === 0 ? strokeMain : strokeSec} />
            </g>
          ))}
          {/* Mini 2D bar chart element */}
          <g transform="translate(245, 225)">
            <rect x="0" y="22" width="8" height="20" rx="2" fill={strokeMain} fillOpacity="0.8" />
            <rect x="12" y="12" width="8" height="30" rx="2" fill={strokeSec} fillOpacity="0.8" />
            <rect x="24" y="4" width="8" height="38" rx="2" fill="#10B981" fillOpacity="0.85" />
          </g>
        </svg>
        <span className="absolute bottom-3 right-4 font-mono text-[11px] text-slate-400">
          2D Vector Mode
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-slate-500/20 bg-slate-900/20 p-6 text-center"
      role="img"
      aria-label="Interactive 2D technology grid fallback"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-cyan-500">
        Interactive Grid View (WebGL Static Mode)
      </p>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
        Select any technology pill below to inspect its analytical applications and linked projects.
      </p>
    </div>
  );
};
