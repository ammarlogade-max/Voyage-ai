"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, MapPin, Repeat, Calendar, FileClock, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useRouter } from "next/navigation";

const cargoTypes = ["Coal", "Iron Ore", "Grain", "Bauxite", "Fertilizer", "Steel Products"];
const ports = ["Newcastle, Australia", "Paradip, India", "Singapore", "Rotterdam, Netherlands"];

export function RequestForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fields, setFields] = useState({ cargoType: "", quantity: "", origin: "", destination: "", voyages: "", start: "", end: "", duration: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateField(field: keyof typeof fields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fields.cargoType) nextErrors.cargoType = "Select a cargo type.";
    if (!fields.quantity || Number(fields.quantity) <= 0 || Number(fields.quantity) > 1000000) nextErrors.quantity = "Enter a quantity between 1 and 1,000,000 MT.";
    if (!fields.origin) nextErrors.origin = "Select an origin port.";
    if (!fields.destination) nextErrors.destination = "Select a destination port.";
    if (fields.origin && fields.origin === fields.destination) nextErrors.destination = "Destination must differ from origin.";
    if (!fields.voyages || Number(fields.voyages) <= 0) nextErrors.voyages = "Enter at least one voyage.";
    if (!fields.start) nextErrors.start = "Select a start date.";
    if (!fields.end) nextErrors.end = "Select an end date.";
    if (fields.start && fields.end && fields.end <= fields.start) nextErrors.end = "End date must be after the start date.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSubmitting(true);
    setSuccess(true);
    window.sessionStorage.setItem(
      "voyageai-vessel-request",
      JSON.stringify({
        cargoType: fields.cargoType,
        quantity: Number(fields.quantity),
        origin: fields.origin,
        destination: fields.destination,
      })
    );
    setTimeout(() => router.push("/dashboard/which-vessel"), 1200);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-bold tracking-tight">New Chartering Request</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Submit cargo and voyage parameters for AI-powered vessel and contract recommendations
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <GlassPanel className="space-y-6 p-6 sm:p-8">
          {success && <div className="rounded-xl border border-teal-soft/30 bg-teal-deep/10 p-3 text-sm text-teal-soft">Request validated. Preparing your recommendation...</div>}
          <FieldGroup icon={Package} label="Cargo Type & Quantity">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select className="input-field" value={fields.cargoType} onChange={(e) => updateField("cargoType", e.target.value)}>
                <option value="" disabled>
                  Select cargo type
                </option>
                {cargoTypes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input value={fields.quantity} onChange={(e) => updateField("quantity", e.target.value)}
                type="number"
                placeholder="Quantity (MT)"
                className="input-field"
                min={1}
              />
            </div>
            <FieldError message={errors.cargoType || errors.quantity} />
          </FieldGroup>

          <FieldGroup icon={MapPin} label="Origin & Destination">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select className="input-field" value={fields.origin} onChange={(e) => updateField("origin", e.target.value)}>
                <option value="" disabled>
                  Origin port
                </option>
                {ports.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <select className="input-field" value={fields.destination} onChange={(e) => updateField("destination", e.target.value)}>
                <option value="" disabled>
                  Destination port
                </option>
                {ports.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.origin || errors.destination} />
          </FieldGroup>

          <FieldGroup icon={Repeat} label="Number of Voyages">
            <input value={fields.voyages} onChange={(e) => updateField("voyages", e.target.value)}
              type="number"
              placeholder="e.g. 4"
              className="input-field sm:w-48"
              min={1}
            />
            <FieldError message={errors.voyages} />
          </FieldGroup>

          <FieldGroup icon={Calendar} label="Required Delivery Period">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input type="date" value={fields.start} onChange={(e) => updateField("start", e.target.value)} className="input-field" />
              <input type="date" value={fields.end} onChange={(e) => updateField("end", e.target.value)} className="input-field" />
            </div>
            <FieldError message={errors.start || errors.end} />
          </FieldGroup>

          <FieldGroup icon={FileClock} label="Contract Duration (months, optional)">
            <input value={fields.duration} onChange={(e) => updateField("duration", e.target.value)}
              type="number"
              placeholder="e.g. 3 — leave blank for spot only"
              className="input-field sm:w-64"
              min={1}
            />
          </FieldGroup>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-glow py-3.5 text-sm font-bold text-void transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto sm:px-8"
          >
            {submitting ? "Analyzing…" : "Generate Recommendation"}
            {!submitting && <ArrowRight size={16} />}
          </button>
        </GlassPanel>
      </motion.form>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1 text-xs text-rose-signal" role="alert">{message}</p> : null;
}

function FieldGroup({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
        <Icon size={13} className="text-cyan-glow" />
        {label}
      </label>
      {children}
    </div>
  );
}
