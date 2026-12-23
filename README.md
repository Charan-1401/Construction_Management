# Highway Material Tracking System (HMTS)

An enterprise-grade React frontend for logistics, transportation, and infrastructure management. Built with modern tooling and designed to integrate with a Django REST API backend.

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 19 + TypeScript |
| Bundler | Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| State | React Context + TanStack Query |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Maps | React Leaflet (OpenStreetMap) |
| Tables | TanStack Table |
| HTTP | Axios |
| Icons | Lucide React |
| Animations | Framer Motion |
| Utilities | clsx, tailwind-merge, date-fns |
| Testing | Vitest + Testing Library |
| Auth | React Context + JWT |
| Toast | Custom toast notification system |

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9 (or yarn/pnpm)

### Installation

```bash
git clone <repo-url>
cd edotfront
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`. The dev server proxies `/api` requests to `http://localhost:8000` (Django backend).

### Build

```bash
npm run build
```

Output is in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

### Test

```bash
npm run test          # Run tests once
npm run test:watch    # Run tests in watch mode
```

## Project Structure

```
src/
├── api/                    # API client functions
├── assets/                 # Static assets
├── components/
│   ├── layout/             # Sidebar, TopNavbar
│   ├── ui/                 # Reusable: Button, Card, Badge, etc.
│   ├── charts/             # Chart wrappers
│   ├── maps/               # Map components
│   ├── tables/             # Table components
│   └── forms/              # Form components
├── hooks/                  # Custom React hooks
├── layouts/
│   ├── AuthLayout.tsx      # Login split-screen layout
│   └── DashboardLayout.tsx # Sidebar + navbar shell
├── pages/
│   ├── Dashboard/          # Main dashboard with KPIs & charts
│   ├── ETickets/           # E-Ticket list, detail, create
│   ├── Tickets/            # Delivery ticket list, detail, create
│   ├── Projects/           # Project cards & management
│   ├── WorkZones/          # Work zone table
│   ├── Trucks/             # Trucks table & live tracking
│   ├── Fleets/             # Fleet management
│   ├── Materials/          # Material inventory
│   ├── Organizations/      # Organization management
│   ├── Analytics/          # Analytics dashboard with charts
│   ├── Notifications/      # Notification center
│   ├── Driver/             # Mobile driver trip view
│   └── Settings/           # Settings & profile
├── routes/                 # React Router configuration
├── services/               # Service layer
├── store/                  # Context providers
├── types/                  # TypeScript type definitions
├── lib/
│   ├── utils.ts            # cn(), formatDate, timeAgo
│   └── mockData.ts         # Mock data for development
├── App.tsx
└── main.tsx
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Split-screen auth with highway background |
| Dashboard | `/dashboard` | KPI cards, delivery/project charts, live truck map, activity feed |
| E-Tickets | `/etickets` | Searchable/filterable ticket list |
| E-Ticket Detail | `/etickets/:id` | Ticket info, timeline, audit log, actions |
| E-Ticket Create | `/etickets/new` | Material request form |
| Deliveries | `/tickets` | Delivery ticket table |
| Delivery Detail | `/tickets/:id` | Status stepper, GPS map, QC notes |
| Delivery Create | `/tickets/new` | New delivery form |
| Live Tracking | `/tracking` | Full-screen Leaflet map with truck markers |
| Driver Mobile | `/driver` | Touch-friendly trip list & active trip view |
| Analytics | `/analytics` | Bar, pie, area, line charts with KPIs |
| Notifications | `/notifications` | Read/unread notifications with mark-all |
| Organizations | `/organizations` | Card grid with add modal |
| Trucks | `/trucks` | Fleet vehicle table |
| Materials | `/materials` | Material inventory & stock levels |
| Projects | `/projects` | Project cards with progress bars |
| Work Zones | `/workzones` | Work zone table |
| Fleets | `/fleets` | Fleet management cards |
| Settings | `/settings` | General preferences & notification toggles |
| Profile | `/profile` | Avatar, personal info, password change |

## Reusable UI Components

| Component | Description |
|-----------|-------------|
| `Button` | Variants: primary, secondary, danger, ghost, outline. Sizes: sm, md, lg |
| `Card` | Bordered card with optional hover effect |
| `StatsCard` | Dashboard KPI card with icon, value, and trend |
| `Badge` | Color-coded status badges (open, assigned, resolved, etc.) |
| `Input` | Text input with optional icon prefix and error state |
| `Select` | Styled dropdown with custom chevron |
| `SearchInput` | Input with search icon prefix |
| `Modal` | Overlay dialog with ESC-to-close and backdrop click |
| `Timeline` | Vertical timeline with completion states |
| `Stepper` | Horizontal step indicator with check marks |
| `Progress` | Animated progress bar with percentage label |
| `Textarea` | Multi-line input with resize-none |
| `EmptyState` | Centered placeholder with icon and action |
| `Loader` | Spinning border animation in 3 sizes |

## Role-Based Navigation

The sidebar adapts based on the logged-in user's role. Example for a driver:

- My Trips
- Current Trip
- Profile

Admin sees all navigation items.

## API Integration

The app is configured to proxy `/api` calls to `http://localhost:8000` (Django REST Framework backend).

```ts
// vite.config.ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true,
    },
  },
},
```

### Axios Setup

Create `src/api/client.ts` to configure Axios with:
- Base URL
- Auth token interceptor
- Error handling

## Design System

| Token | Value |
|-------|-------|
| Primary | `#2563EB` (Blue) |
| Secondary | `#10B981` (Emerald) |
| Accent | `#F59E0B` (Amber) |
| Danger | `#EF4444` (Red) |
| Surface | `#F8FAFC` |
| Text | `#0F172A` |
| Text Secondary | `#64748B` |
| Border | `#E2E8F0` |
| Font | Inter |

## Environment Variables

Create a `.env` file for environment-specific config:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=HMTS
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run linter |
| `npm run lint` | Run linter |

## License

Private — Internal use only.
