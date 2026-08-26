"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Ship,
  PiggyBank,
  ShieldAlert,
  ClipboardList,
  ArrowRight,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { KPICard } from "@/components/ui/KPICard";
import { Badge, riskTone } from "@/components/ui/Badge";
import type {
  DashboardKpis,
  MarketInsights,
  RiskAlert,
  CharteringRequest,
} from "@/lib/types";

const statusTone = {
  Draft: "muted",
  Processing: "amber",
  Recommended: "cyan",
  Approved: "teal",
  Rejected: "rose",
} as const;

export function CommandCenterOverview({
  kpis,
  market,
  alerts,
  requests,
}: {
  kpis: DashboardKpis;
  market: MarketInsights;
  alerts: RiskAlert[];
  requests: CharteringRequest[];
}) {
  const activeAlerts = alerts.filter((a) => !a.acknowledged);

  return (
    <div className="mx-auto max-w-[1400px]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-bold tracking-tight">Command Center</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Fleet-wide operational summary across every active chartering decision
        </p>
      </motion.div>

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KPICard label="Active Voyages" value={kpis.activeVoyages} icon={Ship} accent="cyan" index={0} />
        <KPICard
          label="Total Savings"
          value={`$${(kpis.totalSavingsUsd / 1_000_000).toFixed(2)}M`}
          icon={PiggyBank}
          accent="teal"
          index={1}
        />
        <KPICard
          label="Portfolio Risk"
          value={kpis.portfolioRiskLevel}
          icon={ShieldAlert}
          accent="amber"
          index={2}
        />
        <KPICard label="Idle Vessels" value={kpis.idleVesselsCount} icon={Ship} accent="rose" index={3} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-2"
        >
          <GlassPanel className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
                <ClipboardList size={13} className="text-cyan-glow" /> Recent Chartering Requests
              </div>
              <Link
                href="/dashboard/chartering"
                className="flex items-center gap-1 text-xs font-medium text-cyan-glow hover:underline"
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              {requests.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between rounded-xl bg-panel-raised/60 p-3.5"
                >
                  <div>
                    <div className="text-sm font-semibold">
                      {r.cargoType} · {(r.cargoQuantityMt / 1000).toFixed(0)}K MT
                    </div>
                    <div className="text-xs text-ink-dim">
                      {r.numberOfVoyages} voyages · requested by {r.requestedBy}
                    </div>
                  </div>
                  <Badge tone={statusTone[r.status]}>{r.status}</Badge>
                </div>
              ))}
            </div>
          </GlassPanel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassPanel className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
                <ShieldAlert size={13} className="text-amber-signal" /> Active Risk Alerts
              </div>
              <Link
                href="/dashboard/risk"
                className="flex items-center gap-1 text-xs font-medium text-cyan-glow hover:underline"
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              {activeAlerts.length === 0 && (
                <p className="text-xs text-ink-dim">No unacknowledged alerts.</p>
              )}
              {activeAlerts.map((a) => (
                <div key={a.id} className="rounded-xl bg-panel-raised/60 p-3">
                  <div className="mb-1 flex items-center gap-2">
                    <Badge tone={riskTone(a.level)}>{a.level}</Badge>
                    <span className="text-xs font-semibold">{a.title}</span>
                  </div>
                  <div className="text-[11px] text-ink-dim">{a.route}</div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mt-5"
      >
        <GlassPanel className="p-5">
          <div className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-ink-dim">
            Market Snapshot
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <MarketItem
              icon={market.freightTrendDirection === "down" ? TrendingDown : TrendingUp}
              label="Freight Trend"
              value={`${market.freightTrendDirection === "down" ? "↓" : "↑"} ${market.freightTrendPct}%`}
              tone={market.freightTrendDirection === "down" ? "teal" : "rose"}
            />
            <MarketItem label="Demand Level" value={market.demandLevel} tone="amber" />
            <MarketItem label="Port Congestion" value={market.portCongestion} tone="amber" />
            <MarketItem label="Market Sentiment" value={market.marketSentiment} tone="cyan" />
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  );
}

function MarketItem({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon?: LucideIcon;
  label: string;
  value: string;
  tone: "cyan" | "teal" | "amber" | "rose";
}) {
  const toneColor = {
    cyan: "text-cyan-glow",
    teal: "text-teal-soft",
    amber: "text-amber-signal",
    rose: "text-rose-signal",
  }[tone];
  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-ink-dim">
        {Icon && <Icon size={11} />}
        {label}
      </div>
      <div className={`text-sm font-bold ${toneColor}`}>{value}</div>
    </div>
  );
}
