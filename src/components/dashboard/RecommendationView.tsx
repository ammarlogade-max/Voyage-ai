"use client";

import { motion } from "framer-motion";
import {
  Ship,
  FileCheck2,
  TrendingDown,
  ShieldAlert,
  Clock3,
  CalendarClock,
  PiggyBank,
  CheckCircle2,
  Download,
  Sparkles,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge, riskTone } from "@/components/ui/Badge";
import { CountUp } from "@/components/ui/CountUp";
import { cn, formatUsd } from "@/lib/utils";
import { useChartTheme } from "@/lib/use-chart-theme";
import type { Recommendation } from "@/lib/types";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

export function RecommendationView({ recommendation: r }: { recommendation: Recommendation }) {
  const chart = useChartTheme();
  const chartData = r.contractComparison.map((c) => ({
    type: c.type,
    cost: c.totalCostUsd,
    isRecommended: c.type === r.recommendedContractType,
  }));

  return (
    <div className="mx-auto max-w-[1200px]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-glow/10 text-cyan-glow">
            <Sparkles size={18} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">AI Recommendation</h1>
            <p className="text-xs text-ink-dim">
              Generated {new Date(r.generatedAt).toLocaleString()} · Model {r.modelVersion}
            </p>
          </div>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-glass-border bg-panel-raised px-4 py-2 text-xs font-medium transition-colors hover:bg-panel-hover">
          <Download size={14} /> Export Report
        </button>
      </motion.div>

      {/* Hero savings banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="mb-5"
      >
        <GlassPanel className="p-6 sm:p-8" glow="teal">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
                Estimated Savings vs. Spot-Market Baseline
              </div>
              <div className="mt-1 font-mono text-4xl font-bold text-teal-soft sm:text-5xl">
                <CountUp value={r.estimatedSavingsUsd} prefix="$" />
              </div>
              <div className="mt-1 text-sm text-ink-muted">
                {r.estimatedSavingsPct}% reduction across {r.contractComparison.length} contract
                strategies evaluated
              </div>
            </div>
            <PiggyBank size={48} className="text-teal-deep opacity-60" />
          </div>
        </GlassPanel>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Vessel recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <GlassPanel className="h-full p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
                <Ship size={13} className="text-cyan-glow" /> Recommended Vessel
              </div>
              <Badge tone="teal">{r.recommendedVessel.fitScorePct}% Fit Score</Badge>
            </div>
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-panel-raised text-cyan-glow">
                <Ship size={26} />
              </div>
              <div>
                <div className="text-xl font-bold">{r.recommendedVessel.vesselClass}</div>
                <div className="font-mono text-xs text-ink-dim">
                  {r.recommendedVessel.dwt.toLocaleString()} DWT · {r.recommendedVessel.draft}m
                  draft
                </div>
              </div>
              {r.recommendedVessel.portCompatible && (
                <Badge tone="teal" className="ml-auto">
                  <CheckCircle2 size={11} /> Port Compatible
                </Badge>
              )}
            </div>
            <p className="rounded-xl bg-panel-raised/60 p-4 text-sm leading-relaxed text-ink-muted">
              {r.recommendedVessel.reasoning}
            </p>
          </GlassPanel>
        </motion.div>

        {/* Risk + idle summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col gap-5"
        >
          <GlassPanel className="p-5">
            <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
              <ShieldAlert size={13} className="text-amber-signal" /> Risk Level
            </div>
            <Badge tone={riskTone(r.riskLevel)} className="mb-3 text-sm">
              {r.riskLevel}
            </Badge>
            <ul className="space-y-1.5">
              {r.riskFactors.map((factor, i) => (
                <li key={i} className="flex gap-2 text-xs leading-relaxed text-ink-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-signal" />
                  {factor}
                </li>
              ))}
            </ul>
          </GlassPanel>

          <GlassPanel className="p-5">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
              <Clock3 size={13} className="text-cyan-glow" /> Expected Idle Time
            </div>
            <div className="font-mono text-2xl font-bold">{r.expectedIdleDays} days</div>
          </GlassPanel>

          <GlassPanel className="p-5">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
              <CalendarClock size={13} className="text-teal-soft" /> Market Entry Timing
            </div>
            <div className="font-mono text-sm font-bold text-teal-soft">
              {r.forecast.optimalEntryWindowStart.slice(5)} → {r.forecast.optimalEntryWindowEnd.slice(5)}
            </div>
            <div className="mt-1 text-[11px] text-ink-dim">
              {r.forecast.confidencePct}% confidence · rate expected to ease toward $
              {r.forecast.series[r.forecast.series.length - 1]?.forecastUsdPerMt?.toFixed(1) ?? "—"}/MT
            </div>
          </GlassPanel>
        </motion.div>
      </div>

      {/* Contract comparison */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-5"
      >
        <GlassPanel className="p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
            <FileCheck2 size={13} className="text-cyan-glow" /> Contract Type Comparison
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="h-64 w-full">
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke={chart.grid} strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="type"
                    tick={{ fill: chart.axisText, fontSize: 11 }}
                    axisLine={{ stroke: chart.grid }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: chart.axisText, fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => formatUsd(v, true)}
                  />
                  <Tooltip
                    contentStyle={{
                      background: chart.tooltipBg,
                      border: `1px solid ${chart.tooltipBorder}`,
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                    formatter={(v: number) => formatUsd(v)}
                    labelStyle={{ color: chart.tooltipLabel }}
                  />
                  <Bar dataKey="cost" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, i) => (
                      <Cell key={i} fill={entry.isRecommended ? "#2DD4BF" : chart.grid} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-col justify-center gap-2.5">
              {r.contractComparison.map((c) => (
                <div
                  key={c.type}
                  className={cn(
                    "flex items-center justify-between rounded-xl border p-3.5",
                    c.type === r.recommendedContractType
                      ? "border-teal-deep/50 bg-teal-deep/10"
                      : "border-glass-border bg-panel-raised/40"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{c.type}</span>
                    {c.type === r.recommendedContractType && (
                      <Badge tone="teal">Recommended</Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm font-bold">{formatUsd(c.totalCostUsd, true)}</div>
                    <div className="font-mono text-[10px] text-ink-dim">${c.ratePerMt}/MT</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  );
}
