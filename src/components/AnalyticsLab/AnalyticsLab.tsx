import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { BarChart3, FlaskConical, Sliders, Users } from 'lucide-react';
import { MotionReveal } from '../common/MotionReveal';
import { SectionHeading } from '../common/SectionHeading';

interface AnalyticsLabProps {
  reducedMotion: boolean;
}

type LabTab = 'sales' | 'segmentation' | 'metrics';

const SYNTHETIC_SALES = [
  { month: 'Jan', quarter: 'H1', category: 'Analytics SaaS', revenue: 42000, target: 39000, orders: 64 },
  { month: 'Jan', quarter: 'H1', category: 'BI Consulting', revenue: 28000, target: 26000, orders: 22 },
  { month: 'Jan', quarter: 'H1', category: 'Cloud Data', revenue: 19500, target: 20000, orders: 31 },
  { month: 'Feb', quarter: 'H1', category: 'Analytics SaaS', revenue: 45500, target: 41000, orders: 68 },
  { month: 'Feb', quarter: 'H1', category: 'BI Consulting', revenue: 31000, target: 29000, orders: 25 },
  { month: 'Feb', quarter: 'H1', category: 'Cloud Data', revenue: 22000, target: 21000, orders: 34 },
  { month: 'Mar', quarter: 'H1', category: 'Analytics SaaS', revenue: 51000, target: 46000, orders: 74 },
  { month: 'Mar', quarter: 'H1', category: 'BI Consulting', revenue: 34500, target: 32000, orders: 28 },
  { month: 'Mar', quarter: 'H1', category: 'Cloud Data', revenue: 25500, target: 24000, orders: 38 },
  { month: 'Apr', quarter: 'H1', category: 'Analytics SaaS', revenue: 49000, target: 47000, orders: 71 },
  { month: 'Apr', quarter: 'H1', category: 'BI Consulting', revenue: 33000, target: 33000, orders: 26 },
  { month: 'Apr', quarter: 'H1', category: 'Cloud Data', revenue: 27000, target: 25000, orders: 41 },
  { month: 'May', quarter: 'H1', category: 'Analytics SaaS', revenue: 54000, target: 50000, orders: 79 },
  { month: 'May', quarter: 'H1', category: 'BI Consulting', revenue: 37000, target: 35000, orders: 30 },
  { month: 'May', quarter: 'H1', category: 'Cloud Data', revenue: 29500, target: 27000, orders: 44 },
  { month: 'Jun', quarter: 'H1', category: 'Analytics SaaS', revenue: 58500, target: 53000, orders: 84 },
  { month: 'Jun', quarter: 'H1', category: 'BI Consulting', revenue: 41000, target: 37000, orders: 33 },
  { month: 'Jun', quarter: 'H1', category: 'Cloud Data', revenue: 32000, target: 29000, orders: 47 },
  { month: 'Jul', quarter: 'H2', category: 'Analytics SaaS', revenue: 56000, target: 54000, orders: 80 },
  { month: 'Jul', quarter: 'H2', category: 'BI Consulting', revenue: 38500, target: 36000, orders: 31 },
  { month: 'Jul', quarter: 'H2', category: 'Cloud Data', revenue: 34000, target: 31000, orders: 50 },
  { month: 'Aug', quarter: 'H2', category: 'Analytics SaaS', revenue: 61000, target: 57000, orders: 88 },
  { month: 'Aug', quarter: 'H2', category: 'BI Consulting', revenue: 43000, target: 39000, orders: 35 },
  { month: 'Aug', quarter: 'H2', category: 'Cloud Data', revenue: 36500, target: 33000, orders: 53 },
  { month: 'Sep', quarter: 'H2', category: 'Analytics SaaS', revenue: 64500, target: 60000, orders: 92 },
  { month: 'Sep', quarter: 'H2', category: 'BI Consulting', revenue: 46000, target: 42000, orders: 37 },
  { month: 'Sep', quarter: 'H2', category: 'Cloud Data', revenue: 39000, target: 35000, orders: 56 },
  { month: 'Oct', quarter: 'H2', category: 'Analytics SaaS', revenue: 68000, target: 63000, orders: 96 },
  { month: 'Oct', quarter: 'H2', category: 'BI Consulting', revenue: 48500, target: 45000, orders: 39 },
  { month: 'Oct', quarter: 'H2', category: 'Cloud Data', revenue: 42500, target: 38000, orders: 61 },
  { month: 'Nov', quarter: 'H2', category: 'Analytics SaaS', revenue: 72000, target: 67000, orders: 102 },
  { month: 'Nov', quarter: 'H2', category: 'BI Consulting', revenue: 52000, target: 48000, orders: 42 },
  { month: 'Nov', quarter: 'H2', category: 'Cloud Data', revenue: 46000, target: 41000, orders: 66 },
  { month: 'Dec', quarter: 'H2', category: 'Analytics SaaS', revenue: 76500, target: 71000, orders: 109 },
  { month: 'Dec', quarter: 'H2', category: 'BI Consulting', revenue: 55000, target: 50000, orders: 45 },
  { month: 'Dec', quarter: 'H2', category: 'Cloud Data', revenue: 49500, target: 44000, orders: 71 },
];

const SYNTHETIC_CUSTOMERS = [
  { id: 1, segment: 'Enterprise', frequency: 18, spend: 4200, clv: 75600 },
  { id: 2, segment: 'Enterprise', frequency: 22, spend: 4800, clv: 105600 },
  { id: 3, segment: 'Enterprise', frequency: 16, spend: 3900, clv: 62400 },
  { id: 4, segment: 'Enterprise', frequency: 24, spend: 5100, clv: 122400 },
  { id: 5, segment: 'Enterprise', frequency: 20, spend: 4450, clv: 89000 },
  { id: 6, segment: 'Growth', frequency: 11, spend: 2100, clv: 23100 },
  { id: 7, segment: 'Growth', frequency: 13, spend: 2450, clv: 31850 },
  { id: 8, segment: 'Growth', frequency: 9, spend: 1850, clv: 16650 },
  { id: 9, segment: 'Growth', frequency: 14, spend: 2600, clv: 36400 },
  { id: 10, segment: 'Growth', frequency: 12, spend: 2300, clv: 27600 },
  { id: 11, segment: 'Growth', frequency: 10, spend: 1950, clv: 19500 },
  { id: 12, segment: 'Starter', frequency: 3, spend: 680, clv: 2040 },
  { id: 13, segment: 'Starter', frequency: 5, spend: 820, clv: 4100 },
  { id: 14, segment: 'Starter', frequency: 4, spend: 740, clv: 2960 },
  { id: 15, segment: 'Starter', frequency: 6, spend: 950, clv: 5700 },
  { id: 16, segment: 'Starter', frequency: 2, spend: 520, clv: 1040 },
  { id: 17, segment: 'Starter', frequency: 4, spend: 890, clv: 3560 },
];

// Deterministic synthetic probability scores (20 positive, 80 negative) for interactive threshold explorer
const SYNTHETIC_SCORES = Array.from({ length: 100 }, (_, i) => {
  const actual = i < 22 ? 1 : 0;
  const prob =
    actual === 1
      ? Number((0.42 + ((i * 19) % 55) / 100).toFixed(2))
      : Number((0.06 + ((i * 17) % 62) / 100).toFixed(2));
  return { actual, prob: Math.min(0.97, prob) };
});

const SEGMENT_COLORS: Record<string, string> = {
  Enterprise: '#00D9FF',
  Growth: '#6366F1',
  Starter: '#10B981',
};

export const AnalyticsLab: React.FC<AnalyticsLabProps> = ({ reducedMotion }) => {
  const [activeTab, setActiveTab] = useState<LabTab>('sales');
  const [periodFilter, setPeriodFilter] = useState<'ALL' | 'H1' | 'H2'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [segmentFilter, setSegmentFilter] = useState<string>('All');
  const [threshold, setThreshold] = useState<number>(0.5);

  // Sales calculations
  const filteredSales = useMemo(() => {
    return SYNTHETIC_SALES.filter((row) => {
      const pMatch = periodFilter === 'ALL' || row.quarter === periodFilter;
      const cMatch = categoryFilter === 'All' || row.category === categoryFilter;
      return pMatch && cMatch;
    });
  }, [periodFilter, categoryFilter]);

  const monthlySeries = useMemo(() => {
    const map = new Map<string, { month: string; revenue: number; target: number }>();
    filteredSales.forEach((row) => {
      const cur = map.get(row.month) ?? { month: row.month, revenue: 0, target: 0 };
      cur.revenue += row.revenue;
      cur.target += row.target;
      map.set(row.month, cur);
    });
    return Array.from(map.values());
  }, [filteredSales]);

  const categorySeries = useMemo(() => {
    const map = new Map<string, number>();
    filteredSales.forEach((row) => {
      map.set(row.category, (map.get(row.category) ?? 0) + row.revenue);
    });
    return Array.from(map.entries()).map(([category, revenue]) => ({ category, revenue }));
  }, [filteredSales]);

  const salesKpis = useMemo(() => {
    const totalRevenue = filteredSales.reduce((acc, r) => acc + r.revenue, 0);
    const totalOrders = filteredSales.reduce((acc, r) => acc + r.orders, 0);
    const aov = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    return { totalRevenue, totalOrders, aov };
  }, [filteredSales]);

  // Segmentation calculations
  const filteredCustomers = useMemo(() => {
    if (segmentFilter === 'All') return SYNTHETIC_CUSTOMERS;
    return SYNTHETIC_CUSTOMERS.filter((c) => c.segment === segmentFilter);
  }, [segmentFilter]);

  const segmentDonut = useMemo(() => {
    const counts = new Map<string, number>();
    filteredCustomers.forEach((c) => counts.set(c.segment, (counts.get(c.segment) ?? 0) + c.clv));
    return Array.from(counts.entries()).map(([name, value]) => ({ name, value }));
  }, [filteredCustomers]);

  // ML Threshold calculations
  const mlStats = useMemo(() => {
    let tp = 0;
    let fp = 0;
    let tn = 0;
    let fn = 0;
    SYNTHETIC_SCORES.forEach(({ actual, prob }) => {
      const pred = prob >= threshold ? 1 : 0;
      if (actual === 1 && pred === 1) tp += 1;
      else if (actual === 0 && pred === 1) fp += 1;
      else if (actual === 0 && pred === 0) tn += 1;
      else fn += 1;
    });
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const accuracy = (tp + tn) / SYNTHETIC_SCORES.length;
    return {
      tp,
      fp,
      tn,
      fn,
      precision: Number((precision * 100).toFixed(1)),
      recall: Number((recall * 100).toFixed(1)),
      f1: Number((f1 * 100).toFixed(1)),
      accuracy: Number((accuracy * 100).toFixed(1)),
      chartData: [
        { metric: 'Precision', value: Number((precision * 100).toFixed(1)) },
        { metric: 'Recall', value: Number((recall * 100).toFixed(1)) },
        { metric: 'F1-Score', value: Number((f1 * 100).toFixed(1)) },
        { metric: 'Accuracy', value: Number((accuracy * 100).toFixed(1)) },
      ],
    };
  }, [threshold]);

  return (
    <section id="analytics-lab" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Interactive Playground"
          title="The Analytics Lab"
          subtitle="Interactive browser-based demonstrations showing KPI filtering, segmentation scatter analysis, and ML threshold trade-offs. All charts run on generated synthetic data."
        />

        <MotionReveal reducedMotion={reducedMotion}>
          <div className="glass-panel gradient-border rounded-3xl p-5 sm:p-8">
            {/* Explicit Synthetic Data Notice + Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Analytics Lab modules">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'sales'}
                  onClick={() => setActiveTab('sales')}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    activeTab === 'sales'
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'border-slate-200 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  Sales Dashboard
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'segmentation'}
                  onClick={() => setActiveTab('segmentation')}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    activeTab === 'segmentation'
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'border-slate-200 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Customer Segmentation
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'metrics'}
                  onClick={() => setActiveTab('metrics')}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    activeTab === 'metrics'
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'border-slate-200 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  <Sliders className="h-4 w-4" aria-hidden="true" />
                  ML Metrics Explorer
                </button>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                Illustrative demo — synthetic data
              </span>
            </div>

            {/* Tab 1: Sales Dashboard */}
            {activeTab === 'sales' && (
              <div className="mt-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Date Window:
                      <select
                        value={periodFilter}
                        onChange={(e) => setPeriodFilter(e.target.value as 'ALL' | 'H1' | 'H2')}
                        className="ml-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        <option value="ALL">Full Year (Jan–Dec)</option>
                        <option value="H1">H1 (Jan–Jun)</option>
                        <option value="H2">H2 (Jul–Dec)</option>
                      </select>
                    </label>

                    <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Category:
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="ml-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        <option value="All">All Categories</option>
                        <option value="Analytics SaaS">Analytics SaaS</option>
                        <option value="BI Consulting">BI Consulting</option>
                        <option value="Cloud Data">Cloud Data</option>
                      </select>
                    </label>
                  </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Synthetic Revenue
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold text-cyan-600 dark:text-cyan-300">
                      ${salesKpis.totalRevenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Synthetic Orders
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold text-indigo-600 dark:text-indigo-300">
                      {salesKpis.totalOrders.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Avg Order Value
                    </div>
                    <div className="mt-1 font-display text-2xl font-bold text-emerald-600 dark:text-emerald-300">
                      ${salesKpis.aov.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="h-72 min-w-0 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
                    <h4 className="mb-2 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Monthly Revenue vs Target (Synthetic)
                    </h4>
                    <ResponsiveContainer width="100%" height="88%">
                      <LineChart data={monthlySeries}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A1024',
                            borderColor: '#334155',
                            color: '#F8FAFC',
                            borderRadius: '10px',
                          }}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="revenue"
                          name="Revenue ($)"
                          stroke="#00D9FF"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                          isAnimationActive={!reducedMotion}
                        />
                        <Line
                          type="monotone"
                          dataKey="target"
                          name="Target ($)"
                          stroke="#6366F1"
                          strokeDasharray="4 4"
                          strokeWidth={2}
                          isAnimationActive={!reducedMotion}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="h-72 min-w-0 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
                    <h4 className="mb-2 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Revenue by Category (Synthetic)
                    </h4>
                    <ResponsiveContainer width="100%" height="88%">
                      <BarChart data={categorySeries}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis dataKey="category" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A1024',
                            borderColor: '#334155',
                            color: '#F8FAFC',
                            borderRadius: '10px',
                          }}
                        />
                        <Bar
                          dataKey="revenue"
                          name="Revenue ($)"
                          fill="#6366F1"
                          radius={[6, 6, 0, 0]}
                          isAnimationActive={!reducedMotion}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Customer Segmentation */}
            {activeTab === 'segmentation' && (
              <div className="mt-6 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Filter Segment:
                  </span>
                  {['All', 'Enterprise', 'Growth', 'Starter'].map((seg) => (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => setSegmentFilter(seg)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        segmentFilter === seg
                          ? 'border-cyan-400 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                          : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {seg}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="h-80 min-w-0 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
                    <h4 className="mb-2 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Purchase Frequency vs Average Spend (Synthetic Cohorts)
                    </h4>
                    <ResponsiveContainer width="100%" height="88%">
                      <ScatterChart>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis
                          type="number"
                          dataKey="frequency"
                          name="Purchases / Year"
                          stroke="#94a3b8"
                          fontSize={12}
                        />
                        <YAxis
                          type="number"
                          dataKey="spend"
                          name="Avg Order ($)"
                          stroke="#94a3b8"
                          fontSize={12}
                        />
                        <ZAxis type="number" dataKey="clv" range={[60, 320]} name="Synthetic CLV" />
                        <Tooltip
                          cursor={{ strokeDasharray: '3 3' }}
                          contentStyle={{
                            backgroundColor: '#0A1024',
                            borderColor: '#334155',
                            color: '#F8FAFC',
                            borderRadius: '10px',
                          }}
                        />
                        <Scatter
                          name="Synthetic Customers"
                          data={filteredCustomers}
                          isAnimationActive={!reducedMotion}
                        >
                          {filteredCustomers.map((entry) => (
                            <Cell
                              key={entry.id}
                              fill={SEGMENT_COLORS[entry.segment] ?? '#00D9FF'}
                            />
                          ))}
                        </Scatter>
                      </ScatterChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="h-80 min-w-0 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
                    <h4 className="mb-2 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                      CLV Share by Segment (Donut — Synthetic)
                    </h4>
                    <ResponsiveContainer width="100%" height="88%">
                      <PieChart>
                        <Pie
                          data={segmentDonut}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={56}
                          outerRadius={88}
                          paddingAngle={4}
                          isAnimationActive={!reducedMotion}
                        >
                          {segmentDonut.map((entry) => (
                            <Cell
                              key={entry.name}
                              fill={SEGMENT_COLORS[entry.name] ?? '#6366F1'}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A1024',
                            borderColor: '#334155',
                            color: '#F8FAFC',
                            borderRadius: '10px',
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: ML Classification Metrics Explorer */}
            {activeTab === 'metrics' && (
              <div className="mt-6 space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="threshold-slider"
                      className="font-display text-sm font-semibold text-slate-900 dark:text-white"
                    >
                      Classification Decision Threshold:{' '}
                      <span className="font-mono text-cyan-600 dark:text-cyan-300">
                        {threshold.toFixed(2)}
                      </span>
                    </label>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Adjust threshold to observe Precision vs Recall trade-off (100 synthetic samples)
                    </span>
                  </div>
                  <input
                    id="threshold-slider"
                    type="range"
                    min={0.2}
                    max={0.85}
                    step={0.05}
                    value={threshold}
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    className="mt-3 w-full accent-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Confusion Matrix */}
                  <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Confusion Matrix (Synthetic Validation Set)
                    </h4>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                      <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4">
                        <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                          True Positive (TP)
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {mlStats.tp}
                        </div>
                      </div>
                      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4">
                        <div className="font-mono text-[11px] text-amber-700 dark:text-amber-300">
                          False Positive (FP)
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {mlStats.fp}
                        </div>
                      </div>
                      <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4">
                        <div className="font-mono text-[11px] text-rose-700 dark:text-rose-300">
                          False Negative (FN)
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {mlStats.fn}
                        </div>
                      </div>
                      <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-4">
                        <div className="font-mono text-[11px] text-cyan-700 dark:text-cyan-300">
                          True Negative (TN)
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                          {mlStats.tn}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bar Chart of Metrics */}
                  <div className="h-72 min-w-0 rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-7">
                    <h4 className="mb-2 font-display text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Classification Metrics (%) at Threshold {threshold.toFixed(2)}
                    </h4>
                    <ResponsiveContainer width="100%" height="88%">
                      <BarChart data={mlStats.chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                        <XAxis dataKey="metric" stroke="#94a3b8" fontSize={12} />
                        <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A1024',
                            borderColor: '#334155',
                            color: '#F8FAFC',
                            borderRadius: '10px',
                          }}
                        />
                        <Bar
                          dataKey="value"
                          name="Score (%)"
                          radius={[6, 6, 0, 0]}
                          isAnimationActive={!reducedMotion}
                        >
                          {mlStats.chartData.map((item, idx) => (
                            <Cell
                              key={item.metric}
                              fill={['#00D9FF', '#10B981', '#6366F1', '#8B5CF6'][idx]}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
