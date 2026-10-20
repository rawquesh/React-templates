<div align="center">
  <h1>React Templates</h1>
  <p><strong>Five production-grade React admin dashboard templates — ready to clone, customize, and ship.</strong><br>
  Gym management, CRM, restaurant operations, salon & spa, and store management — each a complete front-end template with rich mock data, multiple themes, and zero backend required.</p>
</div>

[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3%20%7C%204-38bdf8.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🔗 Live Demos

Try the interactive previews running directly in production:

| Template | Vertical | Live Demo |
|---|---|---|
| **FitCore Admin** | Gym & Fitness Center | [gym-dashboard.up.railway.app](https://gym-dashboard.up.railway.app/) |
| **Leads CRM** | Agency Sales CRM | [leads-crm.up.railway.app](https://leads-crm.up.railway.app/) |
| **ServaTable** | Restaurant & Kitchen Display | [restaurant-menu.up.railway.app](https://restaurant-menu.up.railway.app/) |
| **Auralis Care** | Salon, Spa & Clinic | [salon-manager.up.railway.app](https://salon-manager.up.railway.app/) |
| **StoreFlow** | Retail & Inventory | [store-management.up.railway.app](https://store-management.up.railway.app/) |

---

## 📸 Showcase

| FitCore Admin ([Live Demo](https://gym-dashboard.up.railway.app/)) | Leads CRM ([Live Demo](https://leads-crm.up.railway.app/)) |
|---|---|
| [![FitCore Admin](./assets/fitcore/Fitcore%20Cover%20Images.png)](https://gym-dashboard.up.railway.app/) | [![Leads CRM](./assets/LeadsCRM/LeadsCRM%20Cover%20Image.png)](https://leads-crm.up.railway.app/) |

| ServaTable ([Live Demo](https://restaurant-menu.up.railway.app/)) | Auralis Care ([Live Demo](https://salon-manager.up.railway.app/)) | StoreFlow ([Live Demo](https://store-management.up.railway.app/)) |
|---|---|---|
| [![ServaTable](./assets/restaurant/restaurant%20Cover%20Image.png)](https://restaurant-menu.up.railway.app/) | [![Auralis Care](./assets/auralis%20care/salon%20Cover%20Image.png)](https://salon-manager.up.railway.app/) | [![StoreFlow](./assets/storeflow/storeflow%20cover%20image.png)](https://store-management.up.railway.app/) |

More preview screenshots for each template live in the [`assets/`](./assets) folder.

---

## 🚀 Key Features

### 1. Five Complete Business Verticals
- **FitCore Admin** — gym & fitness center management: members, attendance, plans, trainers, classes, payments, branches.
- **Leads CRM** — agency sales CRM: 7-stage Kanban pipeline, lead scoring, contacts, companies, activities, tasks, meetings.
- **ServaTable** — restaurant operations: QR-style menu, categories, orders, tables, kitchen display (KDS), staff, promotions, payments.
- **Auralis Care** — salon, spa & clinic management: appointments, customers, staff, services, weekly schedule, payments.
- **StoreFlow** — retail store management: orders, products, inventory, customers, promotions, CSV exports, reports.

### 2. Three Switchable Themes in Every App
Each template ships with light, dark, and mixed ("duo") themes on a runtime switcher — e.g. FitCore's *Sidebar Light / Sidebar Dark / Dark Mode*, Auralis Care's *Light / Duo / Dark*, ServaTable's *Classic Light / Executive / Night Mode*. Theme tokens live in one config file per project, so rebranding is a single-file change.

### 3. Rich Mock Data, Zero Setup
30+ gym members, 5 membership plans, 10+ trainers, 60+ payments, 7-stage sales pipeline with deals, full restaurant menu with categories and modifiers, salon appointment books, 18 products / 48 orders / 15 customers in StoreFlow — all typed, all realistic, all replaceable with your API later.

### 4. Modern, Strictly-Typed Stack
React 19, Vite 8, TypeScript 6 (strictest settings), Tailwind CSS 3/4, React Router 7, Framer Motion animations, Recharts dashboards, Radix UI primitives. Every project passes `tsc` with **zero errors** and produces a clean production build.

### 5. Working Interactions
Sortable tables, filter bars, add/edit modals, Kanban boards, detail drawers, search with pagination, CSV export, theme switchers, login screens — the buttons do things. During the open-source cleanup every dead button and unwired control was either wired up or removed.

---

## 📦 The Templates

### 1. FitCore Admin — `gym-dashboard/`
> 🌐 **Live Demo:** [https://gym-dashboard.up.railway.app/](https://gym-dashboard.up.railway.app/)

Gym & fitness center membership and attendance dashboard.

- **Pages**: Login, Dashboard, Members, Attendance, Membership Plans, Trainers, Class Schedule, Payments, Reports, Branches, Announcements, Settings, Help & Support
- **Highlights**: member detail drawer with attendance history, class scheduling grid, trainer roster, plan comparison, branch switcher, payment tracking with 60+ records
- **Themes**: Sidebar Light / Sidebar Dark / Dark Mode (`src/contexts/ThemeContext.tsx`)
- **Mock data**: 30+ members, 5 plans, 10+ trainers, 12+ classes, 60+ payments, 4 branches (`src/data/mockData.ts`)
- **Extras**: Playwright test config, Biome lint config

### 2. Leads CRM — `leads-CRM/`
> 🌐 **Live Demo:** [https://leads-crm.up.railway.app/](https://leads-crm.up.railway.app/)

Sales CRM for agencies and service businesses.

- **Pages**: Login, Dashboard, Leads, Lead Details (`/leads/:id`), Pipeline (7-stage Kanban), Contacts, Companies, Activities timeline, Tasks, Meetings, Reports, Team, Settings
- **Highlights**: drag-and-drop-style Kanban pipeline with owner + min-value filters, lead scoring, activity timeline grouped by day, task board with overdue/today/upcoming sections, working theme switcher in Settings
- **Themes**: Light / Professional / Dark (`src/config/theme.ts`, applied via `ThemeContext`)
- **Branding**: one-file rebrand — `src/config/branding.ts` (app name, logo, default theme)
- **Mock data**: leads with companies, deals, activities, tasks, meetings, team members (`src/data/mockData.ts`)
- **Extras**: lazy-loaded routes with Suspense fallback

### 3. ServaTable — `restaurant-menu/`
> 🌐 **Live Demo:** [https://restaurant-menu.up.railway.app/](https://restaurant-menu.up.railway.app/)

Restaurant operations console + customer-facing menu.

- **Pages**: Login, Dashboard, Menu, Categories, Orders, Tables, Kitchen (KDS Kanban), Staff, Promotions, Payments, Reports, Branches, Announcements, Settings (10 tabs)
- **Highlights**: kitchen display board, table floor grid with live status, menu builder with categories and modifiers, branch comparison charts, working Add Staff / Add Table / branch-detail modals
- **Themes**: Classic Light / Executive / Night Mode (`src/theme/themes.ts`)
- **Config**: `src/config/appConfig.ts` (app name, currency, tax) + theme tokens in `src/theme/themes.ts`
- **Mock data**: full menu with categories, orders, tables, staff, promotions, 4 branches (`src/data/mockData.ts`)

### 4. Auralis Care — `salon-manager/`
> 🌐 **Live Demo:** [https://salon-manager.up.railway.app/](https://salon-manager.up.railway.app/)

Salon, spa & clinic appointment management.

- **Pages**: Login, Dashboard, Appointments, Customers, Staff, Services, Schedule (week view), Payments, Reports, Branches, Announcements, Settings
- **Highlights**: week-view schedule with working prev/today/next navigation, appointment booking flow, service catalog with pricing, staff performance tracking
- **Themes**: Light / Duo / Dark, persisted to localStorage (`auralis-theme`) — see `src/theme/themeTokens.ts`
- **Config**: `src/config/appConfig.tsx` (business name, services, working hours)
- **Mock data**: appointments, customers, staff, services, transactions (`src/data/mockData.ts`)

### 5. StoreFlow — `store-management/`
> 🌐 **Live Demo:** [https://store-management.up.railway.app/](https://store-management.up.railway.app/)

Retail store orders, inventory & customer management.

- **Pages**: Auth, Dashboard, Orders, Order Details (`/orders/:orderId`), Products, Product Details (`/products/:productId`), Inventory, Customers, Promotions, Reports, Settings
- **Highlights**: sortable data tables, order timeline, inventory with stock alerts, customer detail with order history, coupon/promotion builder with descriptions, one-click CSV export
- **Themes**: Sidebar Dark / Sidebar Light / Dark (`src/components/theme/ThemeContext.tsx`)
- **Config**: `src/config/theme.ts` — app name, store details, currency, colors, layout tokens in one typed file
- **Mock data**: 18 products, 48 orders, 15 customers (`src/data/`)

---

## 🏗️ Repository Structure

```
React-templates/
├── gym-dashboard/        # FitCore Admin — gym management
│   ├── src/
│   │   ├── pages/        # 13 pages (Login, Dashboard, Members, ...)
│   │   ├── components/   # UI primitives (Radix-based) + layout
│   │   ├── contexts/     # Theme + Auth providers
│   │   └── data/         # Typed mock data
│   ├── tailwind.config.js
│   ├── playwright.config.ts
│   └── package.json
├── leads-CRM/            # Leads CRM — agency sales pipeline
│   ├── src/
│   │   ├── pages/        # 13 pages, lazy-loaded
│   │   ├── config/       # branding.ts + theme.ts (rebrand here)
│   │   ├── context/      # Theme + Sidebar providers
│   │   └── data/         # Typed mock data
│   └── package.json
├── restaurant-menu/      # ServaTable — restaurant operations
│   ├── src/
│   │   ├── pages/        # 14 pages incl. Kitchen KDS
│   │   ├── config/       # appConfig.ts
│   │   ├── theme/        # themes.ts (3 themes)
│   │   └── data/         # Typed mock data
│   └── package.json
├── salon-manager/        # Auralis Care — salon & spa
│   ├── src/
│   │   ├── pages/        # 12 pages
│   │   ├── config/       # appConfig.tsx
│   │   ├── theme/        # themeTokens.ts + themeContext
│   │   └── data/         # Typed mock data
│   └── package.json
├── store-management/     # StoreFlow — retail management
│   ├── src/
│   │   ├── pages/        # 11 pages
│   │   ├── config/       # theme.ts (all-in-one config)
│   │   └── data/         # analytics + typed mock data
│   └── package.json
├── assets/               # Cover art & preview screenshots per template
├── LICENSE               # MIT
└── README.md
```

Each template is **fully independent** — its own `package.json`, its own dependencies, its own dev server. There is no shared code between them and no backend to run.

---

## 💻 System Requirements

- **Node.js** 20+ (22 recommended)
- **pnpm** 10 (`npm i -g pnpm`)
- A modern browser — that's it. No databases, no API keys, no environment files.

---

## ⚡ Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/rawquesh/React-templates.git
cd React-templates

# 2. Pick a template and install
cd store-management
pnpm install

# 3. Run it
pnpm dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Repeat for any other template — each runs standalone on its own port.

**Production build:**

```bash
pnpm build        # type-checks are clean; outputs to dist/
```

---

## 🎨 Customization

Every template is built to be rebranded without touching components:

| Template | Rebrand here | What to change |
|---|---|---|
| FitCore Admin | `src/contexts/ThemeContext.tsx`, `src/data/mockData.ts` | theme list, gym name, members/plans |
| Leads CRM | `src/config/branding.ts` | app name, tagline, logo text, default theme |
| ServaTable | `src/config/appConfig.ts`, `src/theme/themes.ts` | restaurant name, currency, tax rate, theme tokens |
| Auralis Care | `src/config/appConfig.tsx`, `src/theme/themeTokens.ts` | business name, services, hours, theme palettes |
| StoreFlow | `src/config/theme.ts` | store name, address, currency, colors, layout |

To connect a real backend later, replace the `src/data/mockData.ts` exports in any template with API calls — the pages consume plain typed objects, so the UI layer doesn't care where they come from.

---

## ✅ Verification

All five templates were audited before open-sourcing. Each one:

- passes `tsc` with **zero errors** under strict settings (`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `noUnusedLocals`/`noUnusedParameters`),
- produces a clean `vite build`,
- had dead controls fixed: unwired "Add" buttons now open working modals (ServaTable staff/tables, FitCore member actions), stubbed theme switchers wired to the real theme context (Leads CRM), broken select-all checkboxes repaired, and schedule navigation that ignored its own state fixed (Auralis Care).

```bash
cd <template>
./node_modules/.bin/tsc -b --force   # 0 errors
./node_modules/.bin/vite build       # clean build
```

---

## 📄 License

MIT — see [LICENSE](LICENSE). Use these templates in personal and commercial projects freely.
