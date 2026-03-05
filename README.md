# NovaStack — Scalable SaaS UI & Design System Framework

A portfolio-level SaaS Admin Platform and Internal Design System built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and a composable UI layer. This project demonstrates advanced component abstraction, scalable frontend architecture, and production-ready UX patterns.

---

## Product overview

**NovaStack** is a full-stack UI framework that includes:

- **Public marketing site** — Hero, features, pricing, FAQ, and CTA with smooth scroll and animations
- **Authentication** — Login, register, and forgot-password with validation and loading states
- **SaaS dashboard** — Collapsible sidebar, command bar (⌘K), top nav with notifications and user menu, breadcrumbs, page transitions
- **Dashboard modules** — Analytics (KPIs, area/bar charts), Projects (sortable/filterable table with pagination), Kanban (drag-and-drop), Team (member grid, invite modal), Settings (theme, profile, notifications)
- **Design system showcase** — Typography, color palette, spacing, radius, shadows, buttons, inputs, select, tabs, badges, cards, alerts, toasts, tables, empty states, loading skeletons, modals

The codebase is structured for **scalability**, **reusability**, and **maintainability**, with clear separation of concerns and feature-based organization.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + design tokens (CSS variables) |
| UI primitives | Radix UI (via ShadCN-style components) |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| State | Zustand (lightweight global state) |
| Charts | Recharts |
| Icons | Lucide React |

---

## Architecture

### Design philosophy

- **Token-driven UI** — Colors, spacing, radius, and shadows are defined in `app/globals.css` as CSS variables. Components consume these tokens for consistency and theming (light/dark).
- **Variant-based components** — Buttons, badges, alerts, and other components use `class-variance-authority` (CVA) for type-safe variants without prop drilling.
- **Compound components** — Cards, dialogs, and tabs are built as small, composable pieces (e.g. `CardHeader`, `CardContent`).
- **Feature-based structure** — Domain logic lives under `features/` (e.g. `projects`, `kanban`, `team`) so that each area can grow independently.

### Folder structure

```
app/
  (marketing)          # Public landing at /
  (auth)               # Login, register, forgot-password
  (dashboard)          # Dashboard layout + all dashboard routes
    dashboard/         # Overview, analytics, projects, kanban, team, settings, design-system
components/
  ui/                  # Design system primitives (Button, Input, Card, etc.)
  layout/              # Sidebar, header, command bar, breadcrumbs, page transition
  system/              # Optional shared system-level components
features/
  analytics/           # Analytics-specific components (if any)
  projects/           # Projects table and related logic
  kanban/             # Kanban board
  team/               # Team grid, invite (used from dashboard pages)
lib/
  utils/              # cn(), helpers
  constants/          # SITE_CONFIG, NAV_LINKS, DASHBOARD_NAV, KANBAN_COLUMNS
  validations/        # Zod schemas for auth
hooks/                # useToast, etc.
store/                # Zustand store (sidebar, theme)
```

- **Separation of concerns** — UI components are dumb presentational; state and routing live in pages/features or the store.
- **Reusable compound components** — Layout and UI are built so they can be reused across dashboard and future products.
- **Avoid prop drilling** — Global UI state (sidebar collapse, theme) is in Zustand; form state is in React Hook Form.
- **Clean state handling** — No redundant useState for derived data; filters and pagination are computed from a single source of truth where possible.

---

## Design system

The **Design System** page (`/dashboard/design-system`) is the single source of truth for:

- **Typography** — Scale (4xl → xs) and weights
- **Color palette** — Semantic tokens (background, foreground, primary, muted, etc.)
- **Spacing** — Consistent scale (1–12) used in padding and gaps
- **Border radius** — sm, md, lg, xl, 2xl, full
- **Shadows** — soft, medium, large (and glow for focus/primary)
- **Components** — Buttons (variants + sizes), inputs (default, disabled, error), select, tabs, badges, cards, alerts, toasts, tables, empty states, skeletons, modals

All components are **variant-based** and **reusable**. New screens should compose from these building blocks and follow the same tokens so the product stays visually consistent.

---

## Animation standards

- **Framer Motion** is used for:
  - Page transitions (subtle fade + vertical offset)
  - Sidebar collapse (width animation with spring)
  - Modal open/close (scale + fade)
  - List reorder (Kanban) and table row presence
- Motion is **restrained** — no excessive animation; each transition has a clear purpose (feedback, focus, or continuity).

---

## Quality bar

- **Strict TypeScript** — No `any`; proper types for props and store.
- **No inline styling** — Styles come from Tailwind and design tokens.
- **Clean abstraction** — Shared logic in hooks or lib; components stay focused.
- **Loading and empty states** — Tables and lists show skeletons or empty-state messaging where appropriate.
- **Accessibility** — Radix primitives provide focus management and ARIA; labels and semantic HTML are used.
- **Mobile responsive** — Layouts and grids adapt; sidebar collapses to icon-only on small widths (optional enhancement).

---

## Getting started

```bash
npm install
npm run dev
```

- **Marketing:** [http://localhost:3000](http://localhost:3000)
- **Login:** [http://localhost:3000/login](http://localhost:3000/login)
- **Dashboard:** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
- **Design system:** [http://localhost:3000/dashboard/design-system](http://localhost:3000/dashboard/design-system)

Use **⌘K** (or Ctrl+K) in the dashboard to open the command bar and jump between pages.

---

## Scalability reasoning

1. **Route groups** — `(marketing)`, `(auth)`, `(dashboard)` keep layouts and URLs clear without nesting complexity.
2. **Feature folders** — `features/projects`, `features/kanban`, etc. can grow with their own hooks, types, and subcomponents without polluting `components/ui`.
3. **Design tokens** — Theming and rebranding are done in one place (`globals.css`); components stay agnostic.
4. **Zustand** — Minimal global state (sidebar, theme) with optional persist; no need for a heavy client store until product requirements grow.
5. **Compound components** — New dashboard sections can reuse the same layout, command bar, and breadcrumbs; new flows can reuse the same form and modal patterns.

This structure is intended to scale with a growing product and team while keeping the codebase reviewable and maintainable.

---

## License

MIT. Built for portfolio and demonstration purposes.
