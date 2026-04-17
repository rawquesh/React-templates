# Leads CRM for Agencies — Overview

A premium, marketplace-ready React + Vite CRM dashboard UI template built for agencies, service businesses, and client-focused teams. Fully UI-only with rich mock data, animated interactions, and three theme variants.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19.2.4 |
| Bundler | Vite 8.0.3 |
| Language | TypeScript 6.0.2 |
| Styling | Tailwind CSS 4.2.2 |
| Router | React Router DOM 7.14.1 |
| Animations | Framer Motion 12.38.0 |
| Charts | Recharts 3.8.1 |
| Icons | Lucide React 1.8.0 |

---

## Pages (13 total)

| # | Page | Route | Key Content |
|---|---|---|---|
| 1 | Login | `/login` | Split-panel branded login with demo credentials, live stats preview, glassmorphism |
| 2 | Dashboard | `/dashboard` | 6 KPI cards, revenue trend, pipeline donut, lead source chart, deals list, meetings, tasks, activity feed, recent leads table |
| 3 | Leads | `/leads` | Searchable/filterable table, 9 columns, status/source/priority/assignee filters, add lead modal, pagination |
| 4 | Lead Details | `/leads/:id` | Profile hero, lead score, 4-tab layout (Overview/Activities/Tasks/Meetings), edit drawer, quick actions panel |
| 5 | Pipeline | `/pipeline` | 7-stage Kanban board (New → Won/Lost), deal cards with amount/owner/due date, stage stats, add deal modal |
| 6 | Contacts | `/contacts` | List/grid view, profile preview panel, search, segmentation filters, add contact modal |
| 7 | Companies | `/companies` | Card grid with health indicators, industry/size/value, linked contacts, pagination |
| 8 | Activities | `/activities` | Date-grouped timeline, 9 activity types with icons, type and team member filters |
| 9 | Tasks | `/tasks` | Pending/Completed/All tabs, overdue grouping, priority color bars, create task modal |
| 10 | Meetings | `/meetings` | Upcoming/Past tabs, meeting cards with agenda/attendees, schedule meeting modal |
| 11 | Reports | `/reports` | Date range selector, KPIs, revenue trend, win/loss ratio donut, source performance bars, team performance table |
| 12 | Team | `/team` | Member cards with status dots and 4-metric grids, detail panel, invite member button |
| 13 | Settings | `/settings` | 7 sections: Profile, Branding & Theme, Notifications, Pipeline, Permissions, Integrations, Security |

---

## Key Features

### Three Theme Variants
- **Light Theme**: Clean soft light sidebar and content area
- **Professional Theme**: Dark sidebar + bright content area — bold, classy mixed layout
- **Dark Theme**: Full dark sidebar and content with high contrast and premium feel
- Theme switcher accessible from the top-right header — instant in-memory switching with smooth transitions

### Premium UI/UX
- Glassmorphism panels with backdrop blur on select surfaces
- Framer Motion animations throughout: page transitions, card reveals, modal/drawer scale-in, tab indicator sliding, stagger effects
- Custom scrollbars, focus states, and hover lift effects
- Responsive layout: desktop-first with graceful tablet and mobile degradation
- Collapsible sidebar (full → icon-only) + mobile drawer mode

### Dashboard
- 6 KPI stat cards (total leads, qualified leads, won deals, conversion rate, pipeline value, avg response time)
- Revenue & Pipeline trend area chart with 1m/3m/6m toggle
- Pipeline by stage donut chart
- Lead source performance bar chart
- Active deals list, upcoming meetings, today's tasks, recent activity feed
- Recent leads table with inline actions

### Kanban Pipeline
- 7 deal stages: New, Contacted, Qualified, Proposal Sent, Negotiation, Won, Lost
- Per-column deal count badges and total value summaries
- Deal cards showing company, amount, tags, owner avatar, expected close, next step
- AnimatePresence transitions on card enter/exit
- Owner filter dropdown in stats bar

### Mock Data
- 12 leads with full contact info, scores, budget ranges, tags, notes
- 10 deals across all pipeline stages with probability and expected close dates
- 10 contacts with company associations and lead status
- 8 companies with industry, size, health indicators, and open deal counts
- 14 tasks with priority levels, due dates, overdue grouping
- 9 meetings (video/phone/in-person) with agenda and attendee lists
- 15 activity records with typed events and timestamps
- 5 team members with performance metrics
- Aggregated report data: 6-month trends, 7 lead sources, win/loss ratios

### Components (19 reusable)
Avatar, Badge (9 variants), Button (5 variants), Card, GlassCard, StatCard, Modal (4 sizes), Drawer, Input, Textarea, Select, Table, Pagination, Tabs, Dropdown, Timeline, EmptyState, StatusDot, AppShell, PageHeader

---

## Folder Structure

```
src/
├── config/
│   ├── branding.ts     — App name, logo, agency info, user profile, primary color
│   └── theme.ts        — Theme tokens, nav items, status/source/priority arrays
├── context/
│   ├── ThemeContext.tsx   — Light / Professional / Dark theme provider
│   └── SidebarContext.tsx — Collapse + mobile drawer state
├── data/
│   └── mockData.ts     — All mock entities: leads, deals, contacts, companies, tasks, meetings, activities, team, notifications, KPIs, reports
├── hooks/
│   └── usePageAnimation.ts — useSearch, useSelect, usePagination, useFilters
├── utils/
│   └── formatters.ts   — formatCurrency, formatDate, formatRelativeDate, getInitials, isOverdue, getDaysUntil
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx   — Main layout wrapper
│   │   ├── Sidebar.tsx    — Collapsible sidebar with nav
│   │   ├── Header.tsx     — Search, theme switcher, notifications, user menu
│   │   └── PageHeader.tsx — Breadcrumbs, title, subtitle, actions
│   └── ui/              — 19 reusable UI components
├── pages/
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Leads.tsx
│   ├── LeadDetails.tsx
│   ├── Pipeline.tsx
│   ├── Contacts.tsx
│   ├── Companies.tsx
│   ├── Activities.tsx
│   ├── Tasks.tsx
│   ├── Meetings.tsx
│   ├── Reports.tsx
│   ├── Team.tsx
│   └── Settings.tsx
└── routes/
    └── index.tsx   — React Router with lazy-loaded pages + PageLoader
```

---

## Branding & Customization

All brand tokens live in `src/config/branding.ts`:
- App name, logo text, tagline
- Agency name, contact info, website
- Demo user profile (name, email, role, initials)
- Default theme and primary color
- Support and docs URLs

All CSS theme variables (colors, shadows, spacing, typography) are centralized in `src/global.css` and respond to the active theme class on `<html>`.

To rebrand: edit `branding.ts` and `theme.ts` — all 13 pages and 19 components update automatically.
