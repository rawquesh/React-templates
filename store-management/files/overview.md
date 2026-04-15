# StoreFlow — Orders & Inventory Panel

## Overview

**StoreFlow** is a premium, production-ready React admin panel UI template for managing e-commerce store operations. It covers orders, products, inventory, customers, promotions, analytics, and settings — designed to feel like a polished commercial SaaS product that could stand alone on CodeCanyon or be integrated into a full-stack application.

The demo store is pre-configured as **Apex Goods Co.** — a lifestyle essentials brand selling home goods, apparel, kitchenware, and accessories. All mock data is realistic, consistent, and business-appropriate.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v3 with CSS custom properties |
| Routing | React Router v6 |
| Icons | Lucide React |
| Charts | Recharts |
| Language | TypeScript |

---

## Design System

### Color Palette

The entire color system is centralized in [src/config/theme.ts](src/config/theme.ts) and applied via CSS custom properties, making rebranding fast and risk-free.

| Token | Value | Usage |
|---|---|---|
| Primary | `#2563eb` (blue-600) | CTAs, active states, links |
| Primary Hover | `#1d4ed8` (blue-700) | Hover interactions |
| Primary Soft | `#eff6ff` (blue-50) | Subtle backgrounds |
| Surface | `#ffffff` | Cards, modals |
| Background | `#f8fafc` (slate-50) | Page background |
| Border | `#e2e8f0` (slate-200) | Dividers, card borders |
| Success | `#16a34a` (green-600) | Positive states |
| Warning | `#d97706` (amber-600) | Caution states |
| Danger | `#dc2626` (red-600) | Error/delete states |
| Info | `#0891b2` (cyan-600) | Informational states |
| Sidebar BG | `#0f172a` (slate-900) | Navigation background |
| Sidebar Active | `#1d4ed8` (blue-700) | Active nav item |

### Typography
- Font: Inter (loaded via `public/Inter.woff2`)
- Hierarchy: Bold headings (700), medium labels (500), regular body (400)
- Scale: `text-xs` (11px) through `text-2xl` (24px)

### Border Radius
Defined in theme config: `sm: 6px`, `DEFAULT: 8px`, `lg: 12px`, `xl: 16px`, `full: 9999px`

### Layout
- Max content width: `1400px`
- Sidebar: `256px` (collapsed: `72px`)
- Header: `64px` fixed height
- Consistent `gap-4` / `gap-6` spacing between grid sections

---

## Pages

### 1. Dashboard (`/dashboard`)
The operations home screen with four KPI stat cards (revenue, orders, AOV, pending shipments), a revenue trend chart, sales-by-category donut chart, orders trend chart, inventory alerts panel, recent orders table, activity feed, and quick actions grid. Includes a time range filter (7d / 30d / 90d).

**Key features:**
- 4 KPI cards with change indicators vs prior period
- Recharts-based revenue, orders, and category charts
- Live inventory alert cards with direct link to Inventory page
- Activity feed with typed icons and color coding
- Quick action buttons with colored icon circles

### 2. Orders List (`/orders`)
Full-featured order management table with search, multi-filter bar, segmented status tabs (All / Pending / Processing / Shipped / Delivered / Cancelled), bulk selection with bulk status actions, CSV export, pagination, and dropdown action menus per row.

**Key features:**
- 48 mock orders with realistic names, products, and addresses
- Live filtering by status, payment method, and date range
- Multi-select with checkbox and "select all on page"
- Bulk actions: Mark Processing, Mark Shipped, Export
- New Order modal with customer form fields
- Status update modal per individual order
- Payment method labels (Credit Card, PayPal, Bank Transfer, COD)

### 3. Order Details (`/orders/:id`)
Comprehensive order detail view with a 5-step shipment progress indicator, order items with images and pricing breakdown, order timeline with typed event icons, notes section, customer info sidebar, shipping address card, payment details card, and tracking number panel.

**Key features:**
- Step progress bar with active/completed styling
- Full itemized order table with subtotal/shipping/tax/discount
- Timeline with icons per event type (created, paid, processing, shipped, delivered)
- Print and Invoice buttons
- Update Status modal
- Separate sidebar cards for customer, shipping, payment, and order metadata

### 4. Products (`/products`)
Catalog management page with grid/list toggle, product cards showing images, status badge, pricing (with sale price strikethrough), stock level, rating stars, and action menus. Also supports list view table mode.

**Key features:**
- 18 products across 6 categories with realistic SKUs, descriptions, and pricing
- Grid view (4-col responsive) and list view (table) toggle
- Category pill filters with active state
- Stats row: total, active, low stock, out of stock counts
- Add Product modal with full form (name, SKU, category, description, price, cost, stock, threshold, status)
- Archive confirmation modal with warning copy
- Dropdown per card: View, Edit, Archive

### 5. Product Details (`/products/:id`)
Full product editor UI with tabbed sections (Details, Inventory, Shipping, SEO), product gallery with thumbnail switcher, tag management, pricing with margin calculator, variant table, shipping class selector, dimension fields, SEO meta preview block, and sidebar summary card.

**Key features:**
- 4-tab editor: Details, Inventory, Shipping, SEO
- Tag input with Enter-to-add and click-to-remove
- Real-time margin calculation
- Multi-image gallery with thumbnail navigation
- SEO preview card showing title, URL slug, and description
- Publish / Save Draft / Preview actions in header

### 6. Inventory (`/inventory`)
Stock management center with summary cards (total SKUs, units, value, incoming), stock movement chart, warehouse selector, stock-level-filtered table with visual progress bars, restock modal, stock adjustment modal, and movement history table.

**Key features:**
- 18 inventory items across 3 warehouses (San Francisco, Newark, Dallas)
- 3 warehouse locations with unique stock per item
- Color-coded stock bars: green (healthy), amber (low), red (out)
- Incoming stock indicator on each row
- Stock Movement chart showing 30-day in/out trends
- Restock modal: add quantity, supplier info, PO reference
- Stock adjustment modal: add/remove toggle, reason field
- 12 stock movement records with types: stock in, stock out, adjustment, return
- Low stock (amber) and out of stock (red) alert cards at top

### 7. Customers (`/customers`)
Customer relationship management with a table showing avatar, name, email, location, order count, total spend, AOV, last order date, loyalty tier badge, and status. Includes a full customer detail slide-out drawer.

**Key features:**
- 15 customers with realistic names, locations, and spending data
- 4 loyalty tiers: Bronze, Silver, Gold, Platinum with distinct colors
- Search and filter by status (active/inactive/new) and tier
- Customer detail side drawer: contact info, 4-metric spending grid, loyalty badge, tags, notes
- Add Customer modal with name, email, phone, tier, and address fields
- CSV export of customer data
- Tags rendered as badge pills

### 8. Promotions (`/promotions`)
Coupon and banner campaign management with metrics cards, tabbed interface (Coupons / Banner Promotions), coupon table with usage progress bars, copy-to-clipboard, status badges, create/edit/delete modals, and banner preview cards.

**Key features:**
- 8 coupons with 3 types: percentage, fixed amount, free shipping
- Coupon code generator (auto-generates if left blank)
- Usage progress bar per coupon with color change at limit
- Coupon pause/activate toggle inline
- 3 banner promotions with gradient preview, CTA button, impressions/clicks/CTR metrics
- Create Coupon modal: name, code, type, value, min order, max discount, usage limit, dates
- Edit Coupon modal with full field editing
- Delete confirmation with coupon code displayed

### 9. Reports (`/reports`)
Analytics and business intelligence page with period selector (Today / 7d / 30d / 90d / Year), KPI stat cards, revenue-over-time chart, sales-by-channel donut chart, category revenue bars, refund rate widget, inventory turnover table, and top products ranked table.

**Key features:**
- 30 days of daily revenue and order data with weekend dips
- 5 sales channels: Direct, Organic Search, Social, Email, Paid Ads
- Inventory turnover by category (turnover rate + days to sell)
- Refund rate as a circular gauge widget
- Top 5 products table with image, SKU, units, and revenue
- Export PDF (info toast) and Export CSV buttons

### 10. Settings (`/settings`)
Store configuration hub with a left sidebar navigation (8 sections) and right content panel. Sections include: Store Profile, Branding, Notifications, Shipping, Payment Methods, Team Members, Security, and Integrations.

**Key features:**
- Store profile: name, email, phone, address, city, state, ZIP, country, currency, timezone
- Logo display with upload button
- Branding: primary color picker, accent color picker, tagline, welcome message
- Notifications: 6 toggle switches for email notification types
- Shipping: default method, free shipping threshold, standard and express rates
- Payment Methods: 4 methods with enable/disable toggles
- Team Members: 3 demo members with role badges and remove buttons, invite modal
- Security: password change form, 2FA toggle
- Integrations: 5 services (Shopify, Stripe, ShipStation, QuickBooks, Mailchimp) with connect/manage buttons and connected status badges

### Auth Page (`/auth`)
Login UI screen with centered card layout, email/password fields, remember me checkbox, sign in button, and a forgot password link. Uses the same design language as the rest of the app.

---

## Reusable Component Library

Located in [src/components/ui/](src/components/ui/), each component is a standalone, reusable building block.

| Component | Purpose |
|---|---|
| `Avatar` | User avatar with image or initials fallback |
| `Badge` | Status indicator pills with 17+ variant styles |
| `Breadcrumbs` | Page hierarchy trail with links |
| `Button` | Primary, secondary, outline, ghost, danger variants; icon support |
| `Card` | Surface container with padding variants |
| `Drawer` | Slide-in panel (used as overlay in Customers) |
| `Dropdown` | Action menu with icon, divider, and danger support |
| `EmptyState` | Friendly empty data messaging |
| `FilterBar` | Active filter chips with remove buttons |
| `Input` | Text, email, number, password, color, date input fields |
| `Modal` | Dialog overlay with title, description, body, footer |
| `Pagination` | Page navigation with prev/next and page numbers |
| `ProgressBar` | Horizontal progress indicator for usage tracking |
| `StatCard` | KPI card with icon, value, and change percentage |
| `Table` | Sortable, selectable data table with custom renderers |
| `Tabs` | Segmented control for switching content views |
| `Toast` | Notification system for action feedback |
| `Toggle` | On/off switch for settings |

---

## Layout System

[src/components/layout/AppLayout.tsx](src/components/layout/AppLayout.tsx) wraps all pages with:
- **Sidebar** ([src/components/layout/Sidebar.tsx](src/components/layout/Sidebar.tsx)): Dark navy, collapsible (256px → 72px), active route highlighting, notification badges on Orders and Inventory
- **Header** ([src/components/layout/Header.tsx](src/components/layout/Header.tsx)): 64px fixed bar with search, notifications, user menu, and store info
- **Main content area**: Scrollable, padded, max-width constrained

---

## Mock Data

All mock data lives in [src/data/](src/data/) with typed TypeScript interfaces:

| File | Records | Content |
|---|---|---|
| `products.ts` | 18 products | Full catalog with variants, SEO, pricing, stock |
| `orders.ts` | 48 orders | With timeline events, addresses, payment details |
| `customers.ts` | 15 customers | Spending, loyalty tiers, tags, notes |
| `inventory.ts` | 18 items, 3 warehouses | Stock levels, suppliers, locations, movements |
| `coupons.ts` | 8 coupons + 3 banners | Discount types, usage, validity dates |
| `analytics.ts` | 30-day time series | Revenue, orders, category breakdown, KPIs |

---

## Utilities

- [src/utils/export.ts](src/utils/export.ts): CSV export using `Blob` + `URL.createObjectURL` — no server required
- [src/utils/useMediaQuery.ts](src/utils/useMediaQuery.ts): Responsive breakpoint hook
- [src/utils/useMediaQuery.test.ts](src/utils/useMediaQuery.test.ts): Unit tests

---

## Key Features Summary

- **10 fully-designed pages** covering the complete store operations workflow
- **Centralized branding config** at `src/config/theme.ts` — single file to rebrand the entire panel
- **Light theme** as default with a refined blue-based color system
- **Collapsible sidebar** with route-based active state highlighting and badge indicators
- **Recharts charts** throughout: line charts, donut charts, bar charts, and a dual-line stock movement chart
- **Fully interactive** — filters, search, tabs, modals, drawers, toasts, and state updates all work with local React state
- **Responsive design** — sidebar collapses, tables degrade gracefully, cards stack on mobile
- **Semantic and accessible** — labels, focus states, ARIA where needed, strong color contrast
- **Rich mock data** — no lorem ipsum, realistic store name, products, orders, and customers
- **Clean architecture** — separation of data, config, components, pages, and utilities
- **No external dependencies beyond the declared stack** — zero backend, zero Firebase, zero API calls
- **Production-ready folder structure** suitable for commercial template sale
