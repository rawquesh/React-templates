# ServaTable — Restaurant Operations Platform

## Overview

**ServaTable** is a premium, marketplace-ready React + Vite restaurant operations dashboard UI template built for restaurants, cafes, cloud kitchens, lounges, and hospitality businesses. Everything is UI-only: no backend, no database, no API calls. All interactions use local React state with rich, realistic mock data.

The product name is **ServaTable** with the tagline *"Restaurant Operations, Simplified."* and the description *"The complete QR menu & table order management platform for modern restaurants and hospitality businesses."*

The entire template can be rebranded in minutes by editing two centralized configuration files: `src/config/appConfig.ts` and `src/theme/themes.ts`. Includes **13 fully designed pages**, **16+ reusable components**, **3 switchable themes**, **Framer Motion animations**, **Recharts charts**, and a **Radix UI primitive** component system — all styled with Tailwind CSS v4 using a centralized CSS variable architecture.

Initial route is `/login`. Clicking Sign In routes to the main dashboard. The theme switcher is in the top-right header area and switches between Classic Light (light sidebar + light pages), Executive (dark sidebar + white content), and Night Mode (fully dark) instantly.

---

## Key Features

### 1. Three-Switchable Themes (CSS Class-Based)

- **Classic Light** (`.theme-theme1`) — Light sidebar with soft tinted panels + light page backgrounds
- **Executive** (`.theme-theme2`, default) — Rich dark charcoal sidebar + crisp white content area with strong contrast
- **Night Mode** (`.theme-theme3`) — Fully dark immersive with layered dark glass surfaces

All colors are defined as CSS custom properties scoped under the theme class on the root element. No Tailwind `dark:` variants used anywhere. Theme transitions feel smooth and premium.

### 2. Premium Login Page (`/login`)

Split-panel layout with a decorative branded left panel (dark gradient, decorative circles, feature checklist, live stats) and a form on the right. Pre-filled demo credentials. Live stats preview showing order volume and branch performance. Glassmorphism panel elements. Framer Motion staggered entrance animations. Social login buttons (Google, Facebook, GitHub). Simulated async login with 1.2s delay, then navigates to `/dashboard`.

### 3. Collapsible Sidebar Navigation

- Collapsible from 260px to 72px (icon-only mode) via toggle button
- Mobile drawer (off-canvas, animated from left)
- Framer Motion `layoutId="activeNav"` animated active indicator (blue bar on left edge)
- 5 nav groups: Operations, Catalog, Management, Insights, System
- Animated labels on expand/collapse (opacity + width transitions)
- Profile card at bottom with avatar and user info

### 4. Dashboard (`/dashboard`)

Operations home screen with:
- 10 KPI stat cards: Today's Revenue, Total Orders, Active Tables, Pending Orders, Avg Order Value, Completion Rate, Avg Prep Time, Total Staff, Busy Hour, Customer Rating
- Sales trend area chart with 7d/30d/90d toggle
- Category mix donut chart (PieChart)
- Busy hours bar chart
- Live kitchen ticket preview (top 3)
- Live order activity feed
- Busy tables panel
- Quick actions row

### 5. Menu Management (`/menu`)

Premium menu management UI with:
- Category filter tabs
- Grid/List view toggle
- Search by name
- Menu item cards showing image, name, price, tags, dietary indicators, availability, bestseller marker
- Add/Edit item modal with full form (name, description, price, category, tags, prep time, calories, availability)
- Option groups / addons UI in modal
- QR menu preview card showing how item appears in the guest-facing QR menu

### 6. Categories (`/categories`)

- Category cards with emoji icon, color marker, item count, description
- Drag-reorder visual language (drag handles)
- Visibility toggle (active/inactive)
- Sort order controls
- QR Menu — Category Navigation Preview panel showing category pills with emoji icons, colors, and item counts
- Add/Edit category modal

### 7. Table Orders (`/orders`)

- Full-featured order table with columns: Order ID, Table, Branch, Status, Source, Total, Payment, Waiter, Time
- Filters: Status, Branch, Payment Method, Date Range, Waiter
- Search by order ID or table
- Order detail drawer with: order timeline (new → confirmed → preparing → ready → served → completed), line items list, bill summary (subtotal, tax, total), payment status chip, order source badge (QR/Waiter/Counter)
- Action menu: Confirm, Preparing, Ready, Served, Completed, Cancelled
- Pagination at 10 rows per page

### 8. Table Management (`/tables`)

- Floor/table cards grid showing table number, capacity, seat count
- Status indicators: Available (green), Occupied (blue), Reserved (amber), Cleaning (purple)
- Active bill amount for occupied tables
- Server/waiter assigned
- Visual table layout blocks
- Booking/reservation indicators
- Quick actions for opening/closing tables
- Table detail drawer with full info

### 9. Kitchen Display (`/kitchen`)

- 4-column Kanban board: New (cyan) / Preparing (amber) / Ready (green) / Served (purple)
- Kitchen ticket cards with order ID, table number, elapsed timer, priority border (urgent=red, high=amber), station badge, item list
- Advance ticket button to move through statuses
- Prep load summary (count per column)
- High-volume alert banner (>3 new tickets)
- Sound/Pause toggle controls
- `layout` animation on ticket cards for smooth Kanban transitions

### 10. Staff Management (`/staff`)

- Staff grid cards with avatar (initials), role badge, shift indicator (Morning/Evening/Night)
- Assigned tables row
- Performance progress bar (Radix Progress)
- 4-stat performance row: Orders Today, Weekly Orders, Rating, Revenue
- Status badges (Active/Away/Off)
- Staff detail modal with bio, contact info, stats
- Role types: Waiter, Cashier, Kitchen Staff, Manager

### 11. Promotions (`/promotions`)

- Promo cards with gradient banner, name, description, coupon code badge
- Status: Active / Scheduled / Expired / Draft
- Promotion type and discount value
- Dates and usage stats
- Performance mini stats: Total Used, Total Discount Given
- Target audience tags (All Guests, Table Orders, QR Orders)
- Create/Edit promotion modal

### 12. Payments (`/payments`)

- Revenue summary cards: Total Revenue, Pending, Refunded, Processed
- Transaction table: Transaction ID, Order ID, Amount, Method (Cash/Card/UPI/Wallet), Status (Completed/Pending/Refunded), Branch, Time
- Filters: Method, Status, Branch, Date
- Payment method split donut chart
- Daily volume bar chart
- Transaction details modal with receipt preview card

### 13. Reports (`/reports`)

- Date range selector: 7d / 30d / 90d / 12m
- Export Report button
- Revenue trend area chart (gradient fill)
- Order volume line chart
- Top selling dishes bar chart
- Item popularity horizontal bar chart
- Branch performance comparison table with revenue, orders, avg order value
- Cancellation rate metric

### 14. Branches (`/branches`)

- Branch cards with cover image, name, address, phone, manager info
- Operating hours
- Performance stats: Today's Revenue, Today's Orders, Rating
- Branch comparison bar chart
- Map placeholder card with location
- Status badges (Active/Closed)
- Staff count and table count

### 15. Announcements (`/announcements`)

- Pinned notices section
- Announcement cards with category icon, title, content preview, status, audience tags, date
- Status: Published / Scheduled / Draft
- Categories: General, Order Update, Staff Update, Promotion, Maintenance
- Audience tags: All Staff, Kitchen Team, Front of House, Branch-specific
- Compose modal with rich form
- Filters by status and category

### 16. Settings (`/settings`)

10-tab settings configuration:
- **General**: Restaurant name, timezone, currency, language
- **Brand Profile**: Logo, primary color, cover image
- **QR Menu Settings**: Enable QR Menu, Allow Reordering, Show Item Images, Enable Guest Checkout, Auto-print Kitchen Tickets
- **Order Rules**: Max items per order, service charge %, tipping options
- **Taxes & Billing**: Tax rate, invoice prefix, receipt footer
- **Notifications**: Email/SMS/Push toggles
- **Team & Roles**: Role cards (Manager, Head Chef, Supervisor, Waiter, Cashier)
- **Branches**: Branch list management
- **Appearance**: Theme selector (3 cards with visual preview)
- **Integrations**: POS, Printing, Delivery platforms (shown as available)

### 17. QR Menu Preview

Built into Categories and Settings pages. Shows a mobile device mock with category navigation pills, item cards, and QR code placeholder — giving buyers a preview of the guest-facing experience their customers would use.

### 18. Design System

**Glassy/Modern Visual Language:**
- Translucent cards with `backdrop-filter: blur(12px)`
- Soft shadows and thin elegant borders
- Subtle gradient accents used sparingly
- Layered surfaces with refined visual hierarchy
- Premium micro-interactions on every interactive element
- Skeleton shimmer loading states

**CSS Variable Architecture:**
All colors as CSS custom properties in `global.css` under `@theme` and theme class selectors. Variables include: `--color-bg`, `--color-bg-secondary`, `--color-surface`, `--color-surface-raised`, `--color-border`, `--color-text-primary/secondary/muted`, `--color-sidebar-bg`, `--color-sidebar-text`, `--color-primary`, `--color-success/warning/danger/info`, `--color-input-bg`, and 5 shadow levels including `--shadow-glass`.

**Custom utility classes:** `.bg-glass`, `.bg-page`, `.bg-surface`, `.text-primary`, `.border-default`, `.shadow-glass`, etc.

---

## Component Library

### UI Components (`src/components/ui/`)

| Component | Description |
|---|---|
| `Avatar` | Radix Avatar with image or initials fallback |
| `Badge` | Status pills in 7 variants: primary, success, warning, danger, info, purple, muted |
| `Button` | 5 variants × 4 sizes, icon slots, loading spinner, `whileTap` scale animation |
| `Card` / `CardHeader` / `CardTitle` | Glass and surface variants with hoverable state |
| `Dropdown` | Radix dropdown with icon/description/danger/divider support |
| `Input` | Label, error, hint, icon slots; text, email, number, password, search types |
| `Modal` | Radix Dialog, 4 sizes, AnimatePresence scale-in, Escape key close |
| `Drawer` | Slide-in right panel with backdrop, configurable width |
| `Progress` | Radix Progress bar with label |
| `Select` | Radix Select with custom styled trigger |
| `StatCard` | KPI card with value, trend, change %, colored icon background |
| `Table` | Generic table with sorting, selection, custom cell renderers, pagination |
| `Tabs` | Radix Tabs with default/pill/underline variants |
| `ThemeSwitcher` | 3-theme popover with sidebar/page color preview cards |
| `Toast` | Animated notification toast |

### Layout Components (`src/components/layout/`)

| Component | Description |
|---|---|
| `AppShell` | Main layout wrapper: sidebar + header + scrollable main area |
| `Sidebar` | Collapsible navigation (full / icon-only / mobile drawer), animated active indicator |
| `Header` | Top bar: search, quick add, theme switcher, notifications, profile dropdown |

---

## Tech Stack

| Category | Choice |
|---|---|
| Framework | React 19.2.4 |
| Build | Vite 8.0.3 |
| Language | TypeScript 6.0.2 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite` plugin) |
| Routing | React Router DOM v7.14.1 |
| Animation | Framer Motion 12.38.0 |
| Charts | Recharts 3.8.1 (AreaChart, BarChart, PieChart, LineChart) |
| Icons | Lucide React 1.8.0 |
| UI Primitives | Radix UI (7 packages: Avatar, Dialog, Dropdown, Popover, Progress, Select, Switch, Tabs) |
| Utilities | clsx 2.1.1 + tailwind-merge 3.5.0 |

---

## Folder Structure

```
src/
  config/
    appConfig.ts       — App name, logo, nav groups, statuses, branch list, payment methods
  theme/
    themes.ts          — ThemeName type + 3 theme definitions
  data/
    mockData.ts        — All mock data: categories, menuItems, orders, tables, staff,
                         kitchenTickets, payments, promotions, branches, announcements,
                         activityFeed, chart datasets, dashboardStats
  lib/
    cn.ts              — clsx + tailwind-merge utility
    utils.ts           — formatCurrency, formatTime, formatDateTime, getStatusColor
  components/
    layout/
      AppShell.tsx     — Main layout shell
      Sidebar.tsx      — Collapsible sidebar with nav groups
      Header.tsx       — Top header with search, notifications, profile
    ui/                — 16 reusable components
  pages/
    Login.tsx          — Split-panel branded login
    Dashboard.tsx      — KPI cards, charts, live feed
    Menu.tsx           — Menu item grid/list with add modal
    Categories.tsx     — Category management with QR preview
    Orders.tsx         — Order table with detail drawer
    Tables.tsx         — Floor plan grid
    Kitchen.tsx        — Kanban ticket board
    Staff.tsx          — Staff cards with performance
    Promotions.tsx     — Promo cards with stats
    Payments.tsx       — Transaction table + charts
    Reports.tsx        — Analytics charts + export
    Branches.tsx       — Branch cards with comparison
    Announcements.tsx  — Pinned notices + compose modal
    Settings.tsx       — 10-tab settings
  App.tsx              — Root with router + theme state
  main.tsx             — Entry point
  global.css           — Tailwind + CSS variables + theme classes
```

---

## Mock Data Summary

| Entity | Records | Content |
|---|---|---|
| `categories` | 8 | Starters, Mains, Pizza, Burgers, Beverages, Desserts, Chef Specials, Sides |
| `menuItems` | 20 | Real dish names (Truffle Pasta, Smoky BBQ Burger, etc.), prices, Unsplash images |
| `tables` | 10 | Table 1-10, statuses, current bill, server assignment |
| `staff` | 8 | Waiters, Cashiers, Kitchen Staff, Manager roles |
| `orders` | 11 | Full order lifecycle data with line items, status flow, payment info |
| `kitchenTickets` | 5 | Ticket cards across New/Preparing/Ready statuses |
| `payments` | 8 | Transactions across Cash/Card/UPI/Wallet |
| `promotions` | 6 | Active, scheduled, expired promotions with usage stats |
| `branches` | 4 | City Center, Riverside Bistro, Urban Table House, Midtown Kitchen |
| `announcements` | 5 | Pinned and regular notices across all categories |
| `activityFeed` | 10 | Real-time activity events (orders, payments, table opens) |
| `dashboardStats` | object | All KPIs: revenue, orders, tables, staff, ratings |
| `chartData` | various | Sales trends, hourly patterns, category mix, payment split |

---

## Branding & Customization

Edit `src/config/appConfig.ts` to rebrand the entire template:
- App name, tagline, description
- Logo text and icon
- User profile (name, email, initials, avatar)
- Primary color
- Branch list
- Order statuses, payment methods, table statuses
- Nav labels and icons

Edit `src/theme/themes.ts` to adjust theme definitions.

Edit CSS variables in `src/global.css` for deeper color system changes.
