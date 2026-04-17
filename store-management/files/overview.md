# StoreFlow — Orders & Inventory Panel

**StoreFlow** is a premium, marketplace-ready React + Vite admin panel UI template for managing store orders, products, inventory, customers, and analytics. UI-only: no backend, no database, no API calls. All interactions use local React state with rich, realistic mock data.

- **Demo Store**: StoreFlow (Premium lifestyle essentials)
- **Tech Stack**: React 19 + Vite 8 + Tailwind CSS v4 + React Router 7 + Recharts + Lucide React
- **Initial Route**: `/` (Login/Signup page). After sign in, routes to `/dashboard`.
- **Theme System**: 3 themes — sidebar-dark (dark sidebar + light content), sidebar-light (white sidebar), and full dark mode. Theme switcher in the top-right header.

---

## Pages (11 total)

| Route | Page | Description |
|---|---|---|
| `/` | Auth | Split-panel login/signup with branding, password strength indicator, form validation |
| `/dashboard` | Dashboard | 4 KPI cards (revenue, orders, AOV, pending shipments), revenue area chart, orders trend bar chart, category donut chart, low-stock alerts, recent orders table, activity feed, quick actions panel |
| `/orders` | Orders | 48 orders with status tabs (all/pending/processing/shipped/delivered/cancelled), multi-filter search, date range, payment method filter, bulk status updates, CSV export, new order modal |
| `/orders/:orderId` | Order Details | Shipment progress stepper, order items with images, order summary (subtotal/shipping/tax/discount/total), activity timeline, customer info, shipping/billing addresses, payment details, tracking info |
| `/products` | Products | 18 products in grid or list view toggle, category pills, status filter, 4 stat cards (total/active/low-stock/out-of-stock), add product modal, archive confirmation |
| `/products/:productId` | Product Details | Product editor with 4 tabs: Details (name, description, SKU, tags), Inventory (stock, variants table), Shipping (class, dimensions), SEO (title, description, meta preview). Image gallery with thumbnails, summary sidebar |
| `/inventory` | Inventory | 18 SKUs across 3 warehouses, stock level progress bars, stock movement line chart (in/out), low-stock/out-of-stock alert banners, restock modal, stock adjustment modal, movement history table, CSV export |
| `/customers` | Customers | 15 customers with search, status filter, loyalty tier filter, stat cards, detail slide-over drawer (contact, spending, loyalty tier, tags, notes), add customer modal, CSV export |
| `/promotions` | Promotions | Coupons tab: 8 coupons with type icons (percent/fixed/free-shipping), usage progress bars, copy-to-clipboard, CRUD modals, pause/activate toggle. Banners tab: 3 banner promotions with impressions, clicks, and CTR metrics |
| `/reports` | Reports | Date range selector, 4 KPIs (revenue, orders, conversion, AOV), revenue trend chart, sales-by-channel chart, category bar charts, refund rate ring, inventory turnover table, top products table, CSV export |
| `/settings` | Settings | 8 sections in sidebar nav: Store Profile, Branding & Colors, Notifications, Shipping Rates, Payment Methods, Team Members, Security, Integrations |

---

## Key Features

- **Dashboard** — KPI cards, multi-chart overview, recent orders, low-stock alerts, activity feed, quick actions
- **Order Management** — Full order lifecycle: 48 orders, status tabs, filters, bulk actions, detail pages with shipment tracking
- **Product Catalog** — Grid/list toggle, 18 products with variants, categories, pricing, status management
- **Inventory System** — Multi-warehouse stock tracking, movement charts, restock flows, low-stock alerts
- **Customer Management** — 15 customers with loyalty tiers, spending stats, detail drawer, segmentation
- **Promotions Engine** — Coupon codes (percent/fixed/free-shipping), banner campaigns, usage tracking
- **Reports & Analytics** — Date range controls, KPI cards, trend charts, channel analysis, CSV export
- **Settings** — Complete settings panel: store profile, branding, notifications, shipping, payments, team, security, integrations
- **3 Theme Modes** — sidebar-dark, sidebar-light, and full dark mode — switchable instantly from the header
- **Responsive Layout** — Sidebar collapses on mobile, tables degrade gracefully, cards stack cleanly
- **Centralized Branding** — Single `src/config/theme.ts` file controls app name, logo, colors, store identity, and navigation
- **CSV Export** — Browser-native Blob export on orders, inventory, and customers pages
- **Toast Notifications** — Action feedback across all interactive elements
- **Lazy-loaded Routes** — Code-split pages for fast initial load

---

## Components (29 total)

**UI Components** (`src/components/ui/`): Avatar, Badge (18 variants), Breadcrumbs, Button (6 variants × 4 sizes), Card, Dropdown, FilterBar, Input, Select, Textarea, SearchInput, Modal (4 sizes), Pagination, StatCard, Table (sortable, selectable), Tabs (3 variants), Toggle, ProgressBar, Toast (3 types)

**Layout Components** (`src/components/layout/`): AppLayout, Sidebar (collapsible), Header

**Charts** (`src/components/charts/`): RevenueChart, OrdersTrendChart, CategoryChart, ChannelChart, LineTrend

**Theme**: ThemeContext, useThemeAttribute hook, ThemeToggle

---

## Mock Data

| Entity | Records | Content |
|---|---|---|
| Products | 18 | Full schema: name, SKU, description, price, salePrice, cost, category, subcategory, tags, stock, variants, weight, dimensions, shippingClass, seo, salesCount, rating |
| Orders | 48 | id, orderNumber, customer, date, status, paymentStatus, paymentMethod, items, subtotal/shipping/tax/discount/total, addresses, tracking, timeline |
| Customers | 15 | Name, email, phone, avatar, totalSpend, orderCount, avgOrderValue, dates, status, tags, notes, loyaltyTier (bronze/silver/gold/platinum) |
| Inventory | 18 items + 12 movements | SKU, warehouse, stock, thresholds, incoming, cost, retail, supplier, location + 3 warehouses |
| Coupons | 8 + 3 promotions | Percent/fixed/free-shipping coupons with usage limits, status; banner promotions with impressions/clicks |
| Analytics | 30-day trends | Revenue by day, orders by day, sales by category, sales by channel, top 5 products, customer metrics, inventory turnover, refund rate, 4 KPIs with change % |

---

## Folder Structure

```
src/
  config/
    theme.ts          — App name, logo, store identity, color palette, themes,
                        nav items, sidebar width tokens
  data/
    products.ts       — 18 products across 6 categories
    orders.ts         — 48 orders with full lifecycle data
    customers.ts      — 15 customers with loyalty tiers
    inventory.ts      — 18 SKUs + 12 movements + 3 warehouses
    coupons.ts        — 8 coupons + 3 banner promotions
    analytics.ts      — 30-day KPIs, charts, activity feed
  utils/
    export.ts         — Browser-native CSV export (Blob + createObjectURL)
  components/
    charts/            — 5 Recharts components (Area, Bar, Pie, Line)
    layout/
      AppLayout.tsx    — Sidebar + Header + Outlet wrapper
      Sidebar.tsx      — Collapsible nav (256px / 72px), dark sidebar
      Header.tsx       — Search, notifications, theme toggle, profile menu
    theme/
      ThemeContext.tsx — Theme provider (sidebar-dark / sidebar-light / dark)
      useThemeAttribute.ts — Applies data-theme to <html>
      ThemeToggle.tsx   — Dropdown with visual theme previews
    ui/                — 20 reusable components
  pages/
    Auth.tsx           — Login / Signup
    Dashboard.tsx      — KPIs, charts, recent orders, activity, quick actions
    Orders.tsx         — Order list with filters, bulk actions, export
    OrderDetails.tsx   — Full order detail with timeline, shipment, notes
    Products.tsx       — Product grid/list, category filters, stats
    ProductDetails.tsx — Product editor with 4-tab form (Details/Inventory/Shipping/SEO)
    Inventory.tsx      — Stock levels, movements, restock/adjustment modals
    Customers.tsx      — Customer list with detail drawer
    Promotions.tsx     — Coupons and banner promotions tabs
    Reports.tsx        — Analytics dashboard with date range and export
    Settings.tsx       — 8-section settings panel
  routes/
    index.tsx          — React Router with lazy-loaded pages + PageLoader
  App.tsx              — Root: providers (Theme, ErrorBoundary, Toast, Suspense)
  main.tsx             — Entry point: QueryClient, BrowserRouter, StrictMode
  global.css            — Tailwind v4 @theme block + dark mode CSS vars
```
