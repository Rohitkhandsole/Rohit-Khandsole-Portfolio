import React from 'react';
import { ProjectCoverTheme } from '../../data/projects';

interface CoverProps {
  theme: ProjectCoverTheme;
  title: string;
}

const THEME_PALETTES: Record<
  ProjectCoverTheme,
  { from: string; to: string; accent: string; label: string }
> = {
  banking: { from: '#0A1628', to: '#112240', accent: '#00D9FF', label: 'BANKING ML' },
  housing: { from: '#0F172A', to: '#1E1B4B', accent: '#6366F1', label: 'REGRESSION' },
  riceleaf: { from: '#062019', to: '#0F2922', accent: '#10B981', label: 'COMPUTER VISION' },
  gaming: { from: '#16112B', to: '#1E1B4B', accent: '#8B5CF6', label: 'GAMING ANALYTICS' },
  itsm: { from: '#081426', to: '#172554', accent: '#38BDF8', label: 'ITSM PIPELINE' },
  customer: { from: '#0F172A', to: '#162447', accent: '#00D9FF', label: 'POWER BI · CLV' },
  vendor: { from: '#0A192F', to: '#132A3E', accent: '#10B981', label: 'SUPPLY CHAIN ETL' },
  traffic: { from: '#0E1328', to: '#1E1B4B', accent: '#8B5CF6', label: 'LSTM FORECAST' },
  churn: { from: '#1A132F', to: '#111827', accent: '#F59E0B', label: 'CHURN BRIEF' },
  credit: { from: '#0A1628', to: '#1E293B', accent: '#00D9FF', label: 'CREDIT RISK BRIEF' },
  leads: { from: '#0C1A2A', to: '#172554', accent: '#6366F1', label: 'LEAD SCORING BRIEF' },
  temperature: { from: '#0A1D2B', to: '#16283D', accent: '#38BDF8', label: 'TIME-SERIES BRIEF' },
  xray: { from: '#0B1324', to: '#1E293B', accent: '#10B981', label: 'EDUCATIONAL AI' },
  catsdogs: { from: '#171128', to: '#1F2937', accent: '#8B5CF6', label: 'VISION BRIEF' },
};

export const ProjectCoverGraphic: React.FC<CoverProps> = ({ theme, title }) => {
  const palette = THEME_PALETTES[theme];

  return (
    <div
      className="relative h-40 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/60 dark:border-slate-800/80"
      style={{
        background: `linear-gradient(135deg, ${palette.from}, ${palette.to})`,
      }}
    >
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        role="img"
        aria-label={`${title} visual cover`}
      >
        <defs>
          <pattern id={`grid-${theme}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={palette.accent}
              strokeOpacity="0.12"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="400" height="160" fill={`url(#grid-${theme})`} />
        <circle cx="330" cy="36" r="64" fill={palette.accent} fillOpacity="0.12" />

        {theme === 'banking' || theme === 'credit' || theme === 'customer' ? (
          <g>
            {[36, 58, 48, 86, 72, 108, 96].map((h, i) => (
              <rect
                key={i}
                x={36 + i * 32}
                y={135 - h}
                width="18"
                height={h}
                rx="4"
                fill={palette.accent}
                fillOpacity={0.32 + i * 0.09}
              />
            ))}
            <polyline
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              points="45,105 77,84 109,92 141,56 173,68 205,36 237,42"
            />
          </g>
        ) : theme === 'riceleaf' || theme === 'xray' || theme === 'catsdogs' ? (
          <g>
            <rect
              x="44"
              y="32"
              width="96"
              height="96"
              rx="12"
              fill="none"
              stroke={palette.accent}
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            <circle cx="92" cy="80" r="24" fill={palette.accent} fillOpacity="0.24" />
            <path
              d="M175 56 H350 M175 80 H315 M175 104 H280"
              stroke={palette.accent}
              strokeOpacity="0.55"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        ) : theme === 'traffic' || theme === 'temperature' ? (
          <g>
            <path
              d="M24 112 Q72 48 124 90 T224 62 T324 88 T384 44"
              fill="none"
              stroke={palette.accent}
              strokeWidth="3"
            />
            <path
              d="M24 126 Q84 74 134 104 T234 80 T334 102 T384 68"
              fill="none"
              stroke="#6366F1"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </g>
        ) : (
          <g>
            <circle cx="84" cy="80" r="34" fill="none" stroke={palette.accent} strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="84" cy="80" r="14" fill={palette.accent} fillOpacity="0.35" />
            {[
              [84, 80, 178, 46],
              [84, 80, 198, 92],
              [178, 46, 290, 62],
              [198, 92, 290, 108],
            ].map(([x1, y1, x2, y2], idx) => (
              <g key={idx}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={palette.accent} strokeOpacity="0.45" strokeWidth="1.6" />
                <circle cx={x2} cy={y2} r="5.5" fill={palette.accent} />
              </g>
            ))}
          </g>
        )}
      </svg>

      <div className="absolute left-3.5 top-3 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 backdrop-blur">
        {palette.label}
      </div>
    </div>
  );
};
