# Auralis Care — Overview

A premium, marketplace-ready React + Vite UI template for salon, spa, clinic, dental, wellness, and beauty businesses. Everything is UI-only with rich mock data — no backend, no database, no API calls. Built to sell on CodeCanyon with a polished login screen, three theme variants, and glassmorphism design throughout.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19.2.4 |
| Bundler | Vite 8.0.3 |
| Language | TypeScript 6.0.2 |
| Styling | Tailwind CSS 4.2.2 |
| Router | React Router DOM 7.6.3 |
| Animations | Framer Motion 12.16.0 |
| Charts | Recharts 2.15.3 |
| Icons | Lucide React 0.511.0 |
| UI Primitives | Radix UI (Dialog, Dropdown, Select, Tabs, Tooltip, Popover, Switch, Avatar, Separator) |
| Utilities | clsx 2.1.1, tailwind-merge 3.3.0, date-fns 4.1.0 |

---

## Pages (12 total)

| # | Page | Route | Key Content |
|---|---|---|---|
| 1 | Login | `/login` | Split-panel branded login with glassmorphism, social buttons, demo credentials, decorative orbs and grid |
| 2 | Dashboard | `/dashboard` | 8 KPI cards, revenue/service mix charts, upcoming appointments, activity feed, reminders |
| 3 | Appointments | `/appointments` | Searchable table, 7 status filters, branch/staff filters, create/detail modals, reschedule actions |
| 4 | Customers | `/customers` | Customer table with VIP/Regular/New/Follow-up tags, membership tiers, profile modal, notes |
| 5 | Staff | `/staff` | Staff card grid with role-colored bands, rating stars, performance metrics, profile modal |
| 6 | Services | `/services` | Service catalog with category filters, popularity bars, pricing, duration, detail modal |
| 7 | Schedule | `/schedule` | Weekly calendar grid (08:00-19:00), status-colored appointment blocks, daily timeline |
| 8 | Payments | `/payments` | Revenue/payment method charts, transaction table, status filters, detail modal |
| 9 | Reports | `/reports` | 5-tab analytics: overview, bookings, revenue, staff, services — charts and KPI cards |
| 10 | Branches | `/branches` | Branch cards with utilization bars, revenue comparison, add/detail modals |
| 11 | Announcements | `/announcements` | Pinned notices, category/status filters, composer modal with audience targeting |
| 12 | Settings | `/settings` | 8 tabs: General, Business, Notifications, Appearance, Billing, Team, Security, Integrations |

---

## Key Features

### Three Theme Variants

- **Light**: Soft tinted sidebar and content area
- **Duo** (default): Dark charcoal sidebar (#0f1629) + crisp white content area — bold, premium mixed layout
- **Dark**: Fully dark sidebar and content with layered glass cards

Theme switcher is in the top-right header as a segmented pill control with animated active-state indicator. Switching is instant and persisted to localStorage.

### Premium Login Screen

Split-panel layout: dark gradient branded left panel (55% width on desktop) with floating decorative orbs, a grid pattern overlay, live stats preview (appointments today, revenue, clients), and a testimonial quote. Right panel contains the sign-in form with email/password fields, remember me checkbox, forgot password link, social sign-in buttons (Google, GitHub), and a simulated 1.2-second loading state. Fully responsive on mobile.

### Glassy Modern UI

- Translucent cards with `backdrop-blur-xl` for frosted glass effect
- Soft border glows and edge highlights
- Layered surface depth throughout
- Subtle gradient accents used sparingly
- Fine shadows and consistent rounded corners
- Premium micro-interactions on every interactive element

### Framer Motion Animations

- Page transitions with `motion.div` keyed by pathname
- Staggered card reveals with `containerVariants` + `itemVariants` on every page
- Modal and drawer scale-in with backdrop blur
- Tab indicator sliding via `layoutId`
- Hover lift (`whileHover`) on cards and buttons
- `whileTap` press feedback on all buttons
- Skeleton shimmer loaders before content loads
- Theme switch transitions
- Login page entrance choreography

### Dashboard

- 8 KPI StatCards: Today's Appointments, Revenue Today, Total Clients, Staff On Duty, Pending Confirmations, Occupancy Rate, Avg Rating, Cancellations
- Revenue Trend area chart (6-month)
- Service Mix donut/PieChart
- Daily Bookings bar chart (14 days)
- Upcoming Appointments list with status badges
- Live Activity Feed (10 typed events)
- Branch Performance horizontal bar chart
- Reminders & Alerts section

### Appointments Management

- 30 appointments across past 3 days through 2 days future
- Filter by: status (Confirmed, Pending, Checked In, Completed, Cancelled, No-show), branch, staff, service, date range
- Summary cards: Today / Upcoming / Pending / Total
- 8-column data table with customer avatar, service, staff, branch, time range, amount, status badge, action menu
- New Appointment modal with customer, service, staff, date, time fields
- Appointment detail modal with customer profile, Cancel/Reschedule/Confirm actions

### Customer Management

- 10 customers with VIP/Regular/New/Follow-up tags
- Membership tiers: Gold, Silver, Platinum, Bronze
- Total spend, visit count, last visit date
- Important notes section (amber-tinted)
- Customer profile modal with contact info and notes
- Search by name/email

### Staff Directory

- 10 staff members with roles: Stylist, Therapist, Dentist, Aesthetic Specialist, Receptionist, Doctor, etc.
- Role-colored top bar on each card
- Star ratings with review count
- Today's appointments and revenue
- Specialty tags
- Profile modal with extended stats and contact info

### Service Catalog

- 12 services across 8 categories: Hair, Skin, Dental, Medical, Wellness, Spa, Advanced
- Each card has a color-coded category band, description, duration, price, and popularity progress bar
- Category pill filter tabs
- Summary cards: Total / Categories / Avg Price / Total Revenue
- Detail modal with assigned staff

### Weekly Schedule

- 7-day calendar grid with time slots from 08:00 to 19:00
- Appointment blocks color-coded by status (6 statuses with legend)
- Navigation: Previous / Today / Next week
- Today's Timeline panel below the calendar with vertical timeline cards
- Responsive: collapses to list view on mobile

### Payments & Revenue

- 12 transactions with invoice numbers, amounts, methods (card/cash), status (paid/pending/overdue)
- Monthly revenue trend bar chart
- Payment methods pie chart
- Summary cards: Total Revenue / Pending / Overdue / Transactions
- Transaction detail modal with invoice preview card

### Reports & Analytics

5-tab dashboard:
- **Overview**: KPIs, revenue trend, bookings trend
- **Bookings**: Bookings trend area chart, daily bookings bar chart
- **Revenue**: Revenue bar chart, branch revenue comparison
- **Staff**: Staff performance horizontal bar chart
- **Services**: Service popularity pie chart

Insight cards: Repeat Customer Rate, Cancellation Ratio, No-Show Rate

### Branches

- 4 branches: Downtown Studio, North Clinic, Premium Care Center, City Wellness Hub
- Each branch card shows: revenue, bookings, staff count, utilization progress bar
- Animated comparison bars (normalized to max revenue)
- Add Branch and detail modals

### Announcements

- 5 announcements with pinned/priority flags
- Categories: promotion (pink), news (blue), notice (amber)
- Status: Published, Draft, Scheduled
- Audience targeting: All Customers, VIP Customers, Staff Only, Branch Specific
- Composer modal with full form

### Settings

8 tabs:
- **General**: Business name, tagline, contact info, domain mode selector (Salon / Clinic / Wellness)
- **Business**: Business type, Tax ID, address, currency, description
- **Notifications**: Toggle switches for email, SMS, push, digest, staff alerts, payment alerts
- **Appearance**: Theme selector (Light/Duo/Dark cards) + accent color palette
- **Billing**: Active plan card ($49/mo), card details, download invoice
- **Team**: Role-managed team list, invite button
- **Security**: Password change form
- **Integrations**: Google Calendar, Stripe, Slack, Zapier, Google Analytics — connected/available status

---

## Mock Data

All mock data in `src/data/mockData.ts` with TypeScript interfaces:

| Entity | Records | Content |
|---|---|---|
| `branches` | 4 | San Francisco addresses, managers, staff counts, capacity, color codes |
| `staff` | 10 | Specialties, ratings, reviews, daily revenue, appointment counts, status |
| `services` | 12 | 8 categories, duration, price, popularity, color, assigned staff IDs |
| `customers` | 10 | VIP/Regular/New tags, membership tier (Gold/Silver/Platinum/Bronze), spend, notes |
| `appointments` | 30 | Past 3 days through 2 days future, all 6 statuses |
| `payments` | 12 | Card/cash methods, paid/pending/overdue, invoice numbers |
| `announcements` | 5 | Promotion/news/notice categories, published/draft/scheduled, pinned flags |
| `activity` | 10 | Typed events with icons, messages, timestamps |
| `reportData` | aggregated | 6-month bookings/revenue trend, service mix, staff performance, branch performance, 14-day daily bookings |
| `kpiSummary` | computed | 7 values used by Dashboard |

Believable names, services (Haircut, Facial Therapy, Dental Cleaning, Botox Follow-up, Hair Spa, Laser Session), statuses, branches, and monetary values throughout.

---

## Reusable Component Library (14+ components)

| Component | Description |
|---|---|
| `Avatar` | 5 sizes, initials fallback with custom background color |
| `Badge` | Auto-color from `getStatusColor()` map, handles 35+ status values |
| `Button` | 5 variants, 4 sizes, loading spinner, `whileTap` animation |
| `Card` | 4 padding levels, optional hover lift, glass blur variant |
| `StatCard` | Color-accent top bar, icon, trend badge with +/- percentage |
| `ChartContainer` | Title/subtitle/action slot, padding, glass card wrapper |
| `Input` | Label, icon slot, error state |
| `Select` | Radix Select portal dropdown, 4 sizes, check indicator |
| `Modal` | 5 sizes (sm/md/lg/xl/2xl), scale animation, backdrop blur |
| `Dropdown` | Radix DropdownMenu with motion animations, Item/Separator |
| `Tabs` | Radix Tabs with pill-style animated sliding indicator |
| `Table` | Generic typed columns, custom render, empty state |
| `Skeleton` | Pulse animation, card and table variants |
| `EmptyState` | Centered icon, title, description, action button |

`getStatusColor()` utility in `src/lib/utils.ts` handles 35+ status values across appointments, customers, payments, staff, services, and announcements.

---

## Folder Structure

```
src/
  config/
    appConfig.tsx     — App name, logo, tagline, nav items, domain modes
  data/
    mockData.ts       — All mock entities: branches, staff, services, customers,
                        appointments, payments, announcements, activity, reports
  hooks/
    useMobile.ts      — useMobile, useTablet, useSidebar responsive hooks
  lib/
    utils.ts          — cn(), formatCurrency(), getStatusColor(), etc.
  components/
    layout/
      DashboardLayout.tsx  — Shell: sidebar + header + animated outlet
      Header.tsx          — Search, theme switcher, notifications, profile
      Sidebar.tsx         — Collapsible sidebar (full/icon-only/mobile drawer)
    ui/                  — 14 reusable components
  pages/
    Login.tsx         — Split-screen branded login with glassmorphism
    Dashboard.tsx      — KPIs, charts, upcoming appointments, activity feed
    Appointments.tsx   — Table, filters, create/detail modals
    Customers.tsx      — Customer table with tags and profile modal
    Staff.tsx          — Staff card grid with role colors
    Services.tsx       — Service catalog with category filters
    Schedule.tsx       — Weekly calendar grid + daily timeline
    Payments.tsx       — Transaction table and revenue charts
    Reports.tsx        — 5-tab analytics dashboard
    Branches.tsx       — Branch cards with comparison bars
    Announcements.tsx   — Announcement list with composer modal
    Settings.tsx       — 8-tab settings configuration
  theme/
    themeContext.tsx   — ThemeProvider + useTheme hook
    themeTokens.ts     — 3 theme variants with full CSS token maps
  App.tsx             — Empty shell (routing in main.tsx)
  main.tsx            — RouterProvider entry
  global.css          — Tailwind import + CSS variables + Google Fonts
```

---

## Branding & Customization

All branding tokens live in `src/config/appConfig.tsx`:
- App name (`Auralis`), full name (`Auralis Care`), tagline
- Logo text (`A`) and icon type (`sparkle`)
- Domain modes: Salon & Spa / Clinic & Healthcare / Wellness Studio
- Support email and URL
- Company name and year

All CSS variables (colors, shadows, typography via Google Fonts — DM Sans, Outfit, Space Grotesk) are centralized in `src/global.css`. The theme tokens in `src/theme/themeTokens.ts` define per-theme class strings for sidebar, content, and header surfaces.

To rebrand: edit `appConfig.tsx` and `global.css` — all 12 pages and 14 components update automatically. The `cn()` utility (`src/lib/utils.ts`) merges Tailwind classes. The `@` alias maps to `./src/`.

---

## Responsive Behavior

- **Desktop** (1024px+): Full sidebar (260px), header, scrollable content
- **Tablet** (768px–1024px): Icon-only collapsed sidebar (72px), full header
- **Mobile** (<768px): Sidebar hidden, hamburger menu triggers slide-in drawer
