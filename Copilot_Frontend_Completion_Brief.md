# Copilot Build Brief: VoyageAI Pro — Remaining Frontend-Only Work

**Scope boundary, read first: this brief covers FRONTEND ONLY.** No backend, no database, no AI/ML model, no real API integration. Everything below must work using the existing local/mock data patterns already established in this codebase (`src/lib/data-source.ts` and its isolation convention). If a task genuinely cannot be done without a backend, it is explicitly marked "Backend-dependent — skip" below; do not attempt a fake version of it.

---

## 0. Codebase Conventions — Follow These, Don't Reinvent

Before writing anything, read and match the existing patterns:
- **Data isolation:** every screen reads through `src/lib/data-source.ts`, never directly from `sample-data.ts`. New mock data follows the same pattern — add to `sample-data.ts`, expose via a new `getX()` function in `data-source.ts`.
- **No dummy/fake data presented as real:** this is a hard, established rule in this codebase. A loading skeleton is fine. A fabricated "47 new messages" badge with no underlying logic is not. If you add a mock session/auth state (Section 2 below), it must be clearly commented as a frontend-only simulation, not styled or worded to imply it's persisted or secure.
- **Components to reuse, not recreate:** `GlassPanel`, `Badge` (with `riskTone()` helper), `LiveDot`, `KPICard`, `CountUp`, `ThemeToggle`. Check `src/components/ui/` before writing a new primitive.
- **Theme system:** colors are CSS variables (`src/app/globals.css`, `.dark`/`.light` classes), not hardcoded hex, except inside Recharts components which need literal JS values — use `src/lib/use-chart-theme.ts` for those. Never hardcode a hex color in a new component's Tailwind classes.
- **Sidebar/nav source of truth:** `src/components/layout/Sidebar.tsx` (desktop) and `src/components/layout/MobileNav.tsx` (mobile). Both need to be kept in sync with the full route list — see Section 1, this is currently broken.
- **Verification standard:** after every task, run `npm run build` and `npx next lint`. Both must show zero errors before moving to the next task. Do not batch multiple unverified changes.

---

## 1. CRITICAL — Mobile Navigation Gap (fix first, blocks real usage)

**The bug:** `Sidebar.tsx` has 12 items. `MobileNav.tsx` only exposes 5 (Command Center, Live Map, Chartering, Risk, Reports). **7 of 12 pages — Freight Forecast, Vessel Intelligence, Port Intelligence, Contract Simulator, Idle-Time Optimizer, Decision Audit Log, Settings — are currently unreachable on any mobile viewport.** There is no hamburger menu, no "More" overflow, nothing.

**Required fix:**
- Add a 6th mobile nav slot: a "More" button (use a `Menu` or `Grid` icon from `lucide-react`) that opens a bottom sheet or slide-up panel listing all 12 sidebar items with their icons, reusing the same route list already defined in `Sidebar.tsx` (extract that route array into a shared `src/lib/nav-items.ts` so both `Sidebar.tsx` and the new mobile "More" panel read from one source, not two copies that can drift out of sync again).
- The "More" panel should close on route navigation and on backdrop tap, and respect `prefers-reduced-motion` for its open/close transition.
- Verify all 12 routes are reachable from a mobile viewport (test at 375px and 414px widths) before marking this done.

---

## 2. Frontend-Only Authentication UI (mock session, clearly labeled)

**Goal:** a real login/signup UI and role-aware view switching, using local React state/context only — no real credential validation, no real security. This unblocks demoing the "5 roles" concept properly and gives the backend team a UI contract to wire real auth into later.

- Build `/login` and `/signup` pages matching the existing design system (glass panels, cyan/teal accents, IBM Plex fonts) — not generic form templates.
- Build an `AuthContext`/`SessionProvider` (`src/lib/session-context.tsx`) holding a mock "current user" with a `role` field (`Chartering Manager` | `Port Owner` | `Organization Admin` | `System Administrator`). Seed it with a role-selector on the login page — e.g., a dropdown "Log in as: [role]" — since there's no real backend to authenticate against, and comment this clearly as a frontend simulation.
- Gate UI, not routes, by role: the sidebar and specific actions (e.g., the Approve/Reject buttons on `/dashboard/chartering`, which per the SRS are a Port Owner action, not a Chartering Manager one) should show/hide based on the current mock role. Do NOT attempt real route protection/middleware — that requires a backend session and is explicitly out of scope.
- Update `TopNav.tsx`'s profile icon to show the current mock user's name/role and a working "Log out" action that clears the mock session and redirects to `/login`.
- The public landing page (`/`) "Login" link should now go to `/login` instead of `/dashboard/settings`.

---

## 3. Interaction Feedback — Toasts, Confirmations, Loading, Empty States

Several interactive features added recently give no feedback when used:

- **Toast notification system:** add one (a lightweight self-built one is fine, or a small dependency like `sonner` if it fits the existing minimal-dependency philosophy) themed to match the glass/cyan design system. Wire it into:
  - Chartering hub: Approve / Reject / Submit Override actions
  - Settings: Invite user / Deactivate user actions
  - Any future action that mutates local state
- **Confirmation dialogs** for destructive/high-consequence actions: Reject a chartering request, Deactivate a user. A simple themed modal (reuse `GlassPanel` styling) — "Are you sure?" with Cancel/Confirm, not a native `window.confirm()`.
- **Loading states:** every page that fetches via `data-source.ts` async functions currently has no loading UI (they resolve instantly since it's local data, but this must be correct so it doesn't break the moment `data-source.ts` starts making real calls later). Add skeleton loaders (matching `GlassPanel` shapes) using React `Suspense` boundaries or simple `isLoading` state, so the pattern is already correct for when real async data lands.
- **Empty states:** audit every list/table screen (Chartering hub, Risk Alerts, Reports, Audit Log, Vessel Intelligence, Port Intelligence) for what renders when the underlying array is empty. Some already handle this (Idle-Time Optimizer does); make it consistent everywhere — a real empty-state illustration/message, not a blank white/dark gap.

---

## 4. Client-Side Data Export (genuinely functional, no backend needed)

The Reports & Export page's download buttons currently do nothing. This can be made genuinely functional entirely client-side:
- **CSV export:** use a lightweight library (`papaparse` or hand-rolled) to export the currently-displayed data (chartering requests, audit log entries, risk alerts) as a real downloadable `.csv` file, generated from the actual in-memory data — not a fake static file.
- **PDF export:** use `jspdf` or similar to generate a real, styled PDF (matching brand colors/fonts where reasonably possible) for the "Q3 Savings Summary" style reports, populated from the same sample data already in the app.
- Both must produce a real file the browser actually downloads — verify this works, don't just wire up the button to a console.log.

---

## 5. Notification Center (the bell icon currently does nothing)

- Build a dropdown/panel triggered by the bell icon in `TopNav.tsx`, showing recent events — unacknowledged risk alerts, pending chartering approvals, idle-vessel warnings — pulled from the same `data-source.ts` functions already used elsewhere (`getRiskAlerts()`, `getCharteringRequests()`), not new fabricated content.
- Show an unread-count badge on the bell icon, computed from real unacknowledged/pending counts (same discipline as the sidebar's "2 Alert" badge, which is already correctly computed rather than hardcoded).
- Clicking a notification should navigate to the relevant page (e.g., a risk alert notification → `/dashboard/risk`).

---

## 6. Settings — Notification Preferences Should Actually Toggle

The "Notifications" panel on Settings currently just displays descriptive text. Make it interactive:
- Real toggle switches (Email / SMS / Webhook, per alert category) that persist to local component state (or `localStorage`, which is safe to use in a real Next.js app, unlike a sandboxed artifact) so the preference survives a page reload within the browser.
- No actual email/SMS is sent — that's backend-dependent and out of scope — but the UI must genuinely save and reflect the toggle state.

---

## 7. Onboarding Walkthrough (SRS REQ 5.5 — "usable with a single onboarding walkthrough")

- Build a short, dismissible product tour for first-time visitors to `/dashboard` — 4-6 steps highlighting Command Center, Chartering, Live Map, and Risk & Alerts. A lightweight custom implementation (positioned tooltips + a "Next/Skip" control) is preferable to adding a heavy dependency.
- Trigger it once per browser (`localStorage` flag), with a way to manually re-trigger it from Settings ("Replay onboarding tour").

---

## 8. Accessibility Pass (WCAG 2.1 AA, SRS REQ 5.5 "SHOULD")

- **Keyboard navigation audit:** every interactive element (sidebar links, buttons, form inputs, the new toasts/modals/notification panel) must be reachable and operable via keyboard alone. Check tab order specifically on the Chartering hub (Approve/Reject/Override sequence) and the new mobile "More" panel.
- **Visible focus states:** confirm every focusable element has a clear focus ring in both themes (check contrast in light mode specifically — the existing cyan accent may need a stronger focus outline on white backgrounds).
- **ARIA labels:** icon-only buttons (theme toggle, bell, sidebar collapse arrow, mobile nav "More") need `aria-label`s — audit all of them, some already have these, some don't.
- **Color contrast:** run an automated contrast check (e.g., axe DevTools or Lighthouse) across both themes on at least: Command Center, Chartering hub, Risk & Alerts, and the landing page hero (text-over-video contrast specifically, since that's the highest-risk spot).
- **Reduced motion:** already handled for the hero video and Framer Motion entrance animations on the landing page — audit whether the dashboard pages' Framer Motion stagger animations also respect `prefers-reduced-motion` (they currently do not check for it) and fix.

---

## 9. Form Validation Robustness

`RequestForm.tsx` (`/dashboard/request`) currently relies only on native HTML `required`. Improve:
- Real validation messages (not just the browser's default popup) matching the design system, shown inline under each field.
- Cross-field validation: destination port ≠ origin port; delivery window end date must be after start date; cargo quantity must be a positive number within a sane range.
- On successful submit, show a themed success state before the existing redirect to `/dashboard/recommendation` (currently it just silently redirects after a timeout).

---

## 10. SEO & Metadata

- Add proper Open Graph and Twitter Card metadata to the root layout and the landing page specifically (title, description, and a static OG image — generate a simple branded one, don't fetch an external asset).
- Add a `sitemap.ts` and `robots.ts` (Next.js App Router supports these natively) covering the public routes only (not the authenticated dashboard routes).

---

## 11. Error Handling — 404 and Error Boundaries

- Build a themed `not-found.tsx` (currently Next.js's default bare page is used — confirmed by the `/_not-found` route already appearing in the build output with no custom styling).
- Add an `error.tsx` boundary at the dashboard route group level so a runtime error in one page doesn't produce Next.js's raw default error screen — show a themed "Something went wrong" state with a "Try again" action, matching the design system.

---

## 12. Print Styles for Reports

- Add a print stylesheet (`@media print`) so the Reports page (and ideally the AI Recommendation results page, since a Port Owner may want to print a decision for a physical file) renders cleanly on paper — hide the sidebar/nav/theme toggle, ensure charts and text remain legible in black-and-white/grayscale.

---

## 13. Component & E2E Testing (currently zero tests exist anywhere)

- **Unit/component tests:** set up Vitest + React Testing Library (lighter-weight than Jest for a Next.js/Vite-adjacent stack). Cover at minimum: `GlassPanel`, `Badge`/`riskTone()`, `CountUp`, the Chartering hub's approve/reject/override state logic, and the Contract Simulator's cost-recalculation logic (this one has real math worth testing).
- **E2E tests:** set up Playwright. Cover at minimum: navigating every sidebar route successfully loads (no runtime error), the theme toggle persists across a reload, the mobile "More" nav panel opens and navigates correctly, and the Chartering approve/reject flow updates the UI as expected.
- Add both as `npm run test` (unit) and `npm run test:e2e` (Playwright) scripts in `package.json`.

---

## 14. Responsive Audit Across All 18 Routes

A systematic pass was done for the pages built in the last two rounds, but do a full audit now that the page count has grown:
- Test every route at 375px, 768px, 1024px, and 1440px.
- Specifically check: the Contract Simulator's slider layout on mobile, the Decision Audit Log's expandable rows on narrow screens, the Chartering hub's action-button row wrapping on mobile (Approve/Reject/Override/View Recommendation — 4 buttons may crowd on small screens).

---

## Explicitly Out of Scope (Backend-dependent — do not attempt)

- Real authentication/session security, JWT, password hashing
- Real email/SMS sending
- Real CSV/PDF export of anything beyond what's already in the app's local state
- Multi-tenant data isolation (requires a real backend/database)
- Any real AI/ML model, forecasting, or recommendation logic
- Real-time data feeds (AIS, Baltic Exchange, weather, port congestion APIs)
- Persisting anything beyond a single browser session (`localStorage` is fine for preferences; it is not a database)

---

## Definition of Done for This Brief

Every section above is complete when:
- `npm run build` and `npx next lint` both pass with zero errors after all changes
- Every one of the 12 sidebar routes is reachable and fully usable on both desktop and mobile
- No new hardcoded dummy content was added anywhere — new mock data follows the existing `sample-data.ts` → `data-source.ts` isolation pattern
- Every interactive element added gives real, visible feedback (toast, state change, or navigation) — nothing is a decorative button that does nothing when clicked
- Accessibility and responsive checks in Sections 8 and 14 have been performed and documented (which issues were found, which were fixed) — not just assumed fine
