# FitCore Admin — Gym Membership & Attendance Dashboard

FitCore Admin is a premium, production-quality React + Tailwind CSS dashboard UI template for gym owners and fitness businesses. The app is fully frontend-only with realistic mock data, providing a complete management interface for memberships, member records, attendance, plans, trainers, classes, payments, reports, branches, announcements, and settings.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Language | TypeScript 6 |
| Styling | Tailwind CSS 3 with custom CSS design tokens |
| Animation | Framer Motion 12 |
| Icons | Lucide React |
| Charts | Recharts 3 |
| UI Primitives | Radix UI (13 packages) |
| Routing | React Router 7 |
| Utilities | clsx, tailwind-merge, date-fns, valibot |
| Fonts | Inter (Google Fonts) |

## Design System

- **Light-first theme** with optional dark mode and three sidebar variants
- **Primary color**: Refined blue (#3b82f6) with full tonal scale
- **Glassmorphism**: Translucent cards with backdrop-filter blur, soft borders, layered depth
- **Status palette**: Success (green), Warning (amber), Danger (rose/red), Info (cyan/indigo)
- **Typography**: Inter font family with compact, dashboard-appropriate sizing
- **CSS custom properties** for all theme tokens, switching via data-theme on html

### Three Theme Modes

| Theme | Sidebar | Page Background |
|---|---|---|
| sidebar-light | White/near-white | Light |
| sidebar-dark (default) | Slate-900 | Light |
| dark | Slate-900 | Dark slate |

## Pages and Routes

### 1. Dashboard (/)
The central hub featuring:
- Welcome banner with gradient and quick-action buttons
- 6 KPI stat cards: Total Members, Active Memberships, Today's Attendance, Monthly Revenue, Expiring Soon, Trainer Utilization — each with icon, value, trend delta badge, and fade-up entrance animation
- Analytics section: Area chart (attendance trend with 7d/30d/90d toggle), Pie chart (plan distribution), Bar chart (revenue by branch), Line chart (membership growth)
- Operational panels: Recent Check-ins, Expiring Memberships, Inactive Members, Top Trainers, Upcoming Classes
- Activity Feed: Timeline of recent events with color-coded icons and relative timestamps

### 2. Members (/members)
Full member management interface:
- Member stats strip: Total, Active, New This Month, Expired counts
- Filters: Status, Plan, Branch, Search
- Table view: Name, Plan, Branch, Join Date, Renewal Date, Attendance Rate, Payment Status, Status, Actions
- Grid/card view: Toggle between table and card layout
- Add Member modal: Form with personal info, plan selection, branch assignment, trainer assignment, health metrics
- Member detail modal: Avatar, contact info, membership info, attendance summary, recent payments, goals, assigned trainer, emergency contact
- Pagination support

### 3. Attendance (/attendance)
Modern check-in/out tracking page:
- Summary cards: Today's Check-ins, Present Rate, Late Arrivals, Avg Session Duration
- Attendance trend chart: Area chart with date range toggle
- Daily attendance list: Member name, time, class, trainer, status
- Branch-wise breakdown: Bar chart comparing branches
- Late / Missed Members section: Filtered list with engagement indicators
- Filters by branch, date, plan, trainer, class

### 4. Membership Plans (/plans)
Plan management with:
- 5 plan tiers: Basic ($29), Standard ($59, popular), Premium ($99), Elite Personal ($199), Corporate ($45)
- Plan cards: Price, billing cycle, feature list, member count, color-coded badge, popularity marker
- Feature comparison table: Matrix comparing all plans across all features
- Add/Edit Plan modal: Full form for creating or editing plans

### 5. Trainers (/trainers)
Trainer management with:
- Trainer cards: Avatar, name, specializations (color-coded badges), rating (stars), hourly rate, status indicator
- Trainer detail modal: Bio, certifications, specializations, classes handled, assigned members count, schedule preview, performance metrics
- Performance metrics: Classes this week, Members assigned, Rating, Hourly rate
- Status filters: Active, On Leave

### 6. Classes and Schedule (/classes)
Class management with:
- Weekly calendar grid: 7-column layout showing class schedule across time slots
- Class cards: Name, trainer, time, duration, room, capacity, current enrollment, category badge
- 12+ class types: Yoga, HIIT, Cardio Blast, Strength Training, Spinning, Pilates, CrossFit, Zumba, Bootcamp, Boxing, Meditation, Aqua Fitness
- Class detail modal: Full schedule, enrolled members, trainer info, room details
- Filters: Category, Trainer, Day

### 7. Payments (/payments)
Payment management with:
- Revenue summary cards: Monthly Revenue, Pending Payments, Overdue, Average Transaction
- Recent transactions table: Invoice ID, Member, Plan, Amount, Method, Status, Date
- Payment method split chart: Pie chart (Cash, Card, UPI, Net Banking)
- Overdue payments block: Alert-styled list of outstanding payments
- Subscription renewals: Upcoming renewals with member and plan info
- Transaction detail modal: Full invoice preview with member info
- Filters by date, branch, plan, status
- Pagination

### 8. Reports (/reports)
Analytics and reporting with:
- Revenue trend: Area chart over 12 months
- Attendance vs Revenue overlay: Dual-axis chart
- Membership growth: Line chart with trend
- Class occupancy: Bar chart by class type
- Plan distribution: Pie/donut chart
- Peak hours: Bar chart of busiest hours
- Branch performance: Grouped bar chart comparing branches
- Trainer performance: Horizontal bar chart
- Retention widgets: Churn rate, renewal rate, new member acquisition
- Export card UI with download buttons (PNG, CSV)

### 9. Branches (/branches)
Multi-location management with:
- 4 branch cards: Downtown, Marina, SoMa, Palo Alto
- Per-branch details: Address, manager, operating hours, member count, trainer count, revenue
- Mini charts: Attendance and revenue charts per branch
- Occupancy progress bars: Visual capacity indicators
- Feature pills: Amenities per branch (Pool, Sauna, Parking, etc.)
- Compare branches panel: Side-by-side comparison table

### 10. Announcements (/announcements)
Internal communication system:
- Announcement cards: Category badge, title, content, author, date, pinned status
- Categories: General, Promo, Event, Maintenance, Trainer, Health Tip
- Status filters: Published, Draft, Scheduled
- Pinned announcements: Highlighted at top
- Compose modal: Full editor with title, content, category, audience targeting, scheduling, pin toggle

### 11. Settings (/settings)
Tabbed settings panel:
- General: Business name, timezone, currency, date format
- Business: Address, contact, tax ID, logo upload UI
- Notifications: Email, SMS, push notification toggles
- Billing: Subscription plan display, invoice settings
- Team: Invite member UI, role management table
- Appearance: Theme switcher (light/dark/sidebar variants), accent color picker
- Integrations: Connected services list with status indicators

### 12. Login Page (/login)
Split-panel authentication:
- Left panel: Gradient background with decorative concentric circles, branding
- Right panel: Login/Register form toggle with animated transitions

### 13. Help and Support (/help)
Guides and tutorials list with contact support options

## Component System

Reusable UI primitives built on Radix UI with consistent glassmorphism styling:

| Component | Variants |
|---|---|
| Button | primary, secondary, outline, ghost, danger, success / sizes: sm, md, lg, icon |
| Card | default, glass, bordered / hover effects |
| Badge | default, success, warning, danger, info, purple, muted |
| Avatar | sizes xs-xl, status dot, color derived from name |
| Input | text, search (expandable), with icons |
| Select | Radix-based with custom styling |
| Modal / Dialog | Animated open/close transitions |
| DropdownMenu | Nested menus, icons, dividers |
| Tabs | Animated indicator slide |
| Progress | Linear progress bars |
| Skeleton | Shimmer loading placeholders |
| Tooltip | Hover tooltips via Radix |
| Toast | Success/error/info notifications |
| EmptyState | Icon + message + action |
| ThemeToggleDialog | Inline popover with 3 theme previews |

## Layout Architecture

- AppShell: Full-height layout with sidebar + main area
- Sidebar: 256px expanded / 72px collapsed, grouped navigation with icons + labels, animated active indicator via Framer Motion layoutId, user profile at bottom, mobile overlay drawer
- Header: Sticky top bar with page title, breadcrumb, expandable search, date range filter, Add New dropdown, notification bell, theme toggle, profile menu
- Page transitions: Framer Motion fade-up animations on route change

## Animation and Motion

- Staggered entrance animations for KPI cards and list items
- Page transitions with fade-up effect
- Sidebar collapse/expand with smooth width animation
- Animated active nav indicator sliding between menu items
- Hover lift on clickable cards (translateY + shadow)
- Drawer/modal slide-in transitions
- Chart reveal animations
- Toast notification enter/exit
- Skeleton shimmer effect
- Respects prefers-reduced-motion

## Mock Data

- 30+ members with full profiles (name, email, phone, status, plan, branch, trainer, attendance rate, goals, health metrics)
- 5 membership plans across price tiers ($29-$199/month)
- 10+ trainers with specializations, certifications, bio, rating, hourly rate
- 12+ gym classes with schedule, trainer, room, capacity
- 60+ payment transactions with invoice IDs, methods, statuses
- 4 gym branches with full location details, managers, amenities
- 90-day rolling attendance records
- Activity feed with 12+ recent events
- 9 dashboard KPIs with growth percentages
- 8 chart datasets covering all analytics needs

## Responsive Design

| Breakpoint | Behavior |
|---|---|
| Desktop (1024px+) | Full expanded sidebar, dense data tables |
| Tablet (768-1024px) | Collapsible icon sidebar, adapted layouts |
| Mobile (<768px) | Hidden drawer sidebar with hamburger toggle, stacked layouts, simplified tables |

## File Structure

```
src/
  main.tsx          - Entry point, sets data-theme before paint
  App.tsx           - Router + providers setup
  global.css        - Tailwind + CSS design tokens + custom scrollbar
  components/ui/    - 15 reusable UI components
  contexts/         - AuthContext, ThemeContext
  data/             - TypeScript types + full mock dataset + helper functions
  layouts/          - AppLayout, Sidebar, Header
  lib/              - Utilities (cn, formatCurrency, formatNumber, etc.)
  pages/            - All 13 page components
```
