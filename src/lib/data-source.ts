// ────────────────────────────────────────────────────────────────────────────
// SINGLE DATA ACCESS POINT
//
// Every screen in this app imports data through the functions below — never
// directly from `sample-data.ts`. This is deliberate: when the real backend
// (FastAPI/Node services described in the architecture doc) is ready, only
// this file changes to real `fetch()` calls against the real API routes.
// No component code needs to change.
// ────────────────────────────────────────────────────────────────────────────

import {
  SAMPLE_PORTS,
  SAMPLE_VESSELS,
  SAMPLE_ROUTE,
  SAMPLE_DASHBOARD_KPIS,
  SAMPLE_MARKET_INSIGHTS,
  SAMPLE_FORECAST,
  SAMPLE_RECOMMENDATION,
  SAMPLE_RISK_ALERTS,
  SAMPLE_IDLE_TIME,
  SAMPLE_REQUESTS,
  SAMPLE_AUDIT_LOG,
  SAMPLE_VESSEL_CLASS_OPTIONS,
} from "./sample-data";

export async function getDashboardKpis() {
  return SAMPLE_DASHBOARD_KPIS;
}

export async function getMarketInsights() {
  return SAMPLE_MARKET_INSIGHTS;
}

export async function getActiveRoute() {
  return SAMPLE_ROUTE;
}

export async function getPorts() {
  return SAMPLE_PORTS;
}

export async function getVessels() {
  return SAMPLE_VESSELS;
}

export async function getForecast() {
  return SAMPLE_FORECAST;
}

export async function getRecommendation() {
  return SAMPLE_RECOMMENDATION;
}

export async function getRiskAlerts() {
  return SAMPLE_RISK_ALERTS;
}

export async function getIdleTimeEntries() {
  return SAMPLE_IDLE_TIME;
}

export async function getCharteringRequests() {
  return SAMPLE_REQUESTS;
}

export async function getAuditLog() {
  return SAMPLE_AUDIT_LOG;
}

export async function getVesselClassOptions() {
  return SAMPLE_VESSEL_CLASS_OPTIONS;
}
