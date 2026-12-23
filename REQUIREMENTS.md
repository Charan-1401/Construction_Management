# Frontend Requirements — Highway Material Tracking System

## 1. Project Overview

The Highway Material Tracking System (HMTS) is an enterprise-grade web application for managing logistics, transportation, and infrastructure projects. The frontend serves as the user interface for tracking materials, e-tickets, deliveries, fleets, and analytics across highway construction projects.

## 2. Functional Requirements

### 2.1 Authentication

- **FR-AUTH-01**: Users shall authenticate via username and password
- **FR-AUTH-02**: The login page shall display a split-screen layout with branding and statistics
- **FR-AUTH-03**: "Remember Me" functionality shall persist the session
- **FR-AUTH-04**: Users shall be able to log out from the sidebar or profile menu
- **FR-AUTH-05**: Unauthenticated users shall be redirected to `/login`

### 2.2 Dashboard

- **FR-DASH-01**: Display KPI cards: E-Tickets count, Deliveries count, Active Trucks, Delayed count
- **FR-DASH-02**: Show a delivery status bar chart (completed vs pending by day)
- **FR-DASH-03**: Show a project breakdown donut chart
- **FR-DASH-04**: Display a weekly deliveries area chart trend
- **FR-DASH-05**: Show a live truck map with Leaflet markers
- **FR-DASH-06**: Display today's deliveries, pending tickets, active trucks, and notifications widgets
- **FR-DASH-07**: Show a recent activities feed

### 2.3 E-Tickets

- **FR-ETK-01**: List all e-tickets in a searchable, filterable table
- **FR-ETK-02**: Filter by status (Open, Assigned, Resolved, Cancelled), project, and vendor
- **FR-ETK-03**: Color-coded status badges (Blue=Open, Orange=Assigned, Green=Resolved, Red=Cancelled)
- **FR-ETK-04**: Create new e-tickets via a form with project, work zone, material, quantity, vendor, and notes
- **FR-ETK-05**: View ticket detail with ticket information, timeline, and audit log
- **FR-ETK-06**: Action buttons: Assign Vendor, Resolve, Cancel (context-dependent)

### 2.4 Delivery Tickets

- **FR-DLV-01**: List all deliveries in a searchable, filterable table
- **FR-DLV-02**: Filter by status (Created, In Transit, Arrived, Accepted, Billed)
- **FR-DLV-03**: Status stepper visualization (5 steps)
- **FR-DLV-04**: View delivery detail with GPS map, QC notes, and ETA
- **FR-DLV-05**: Create new delivery tickets
- **FR-DLV-06**: Action buttons: Accept, Bill (context-dependent)

### 2.5 Live Truck Tracking

- **FR-TRK-01**: Display a full-screen Leaflet map with truck markers
- **FR-TRK-02**: Color-coded markers by status (Blue=In Transit, Gray=Idle, Orange=Loading)
- **FR-TRK-03**: Click marker to select truck and show details
- **FR-TRK-04**: Sidebar showing truck list with selection highlighting
- **FR-TRK-05**: Selected truck panel with driver, speed, ETA, coordinates, last updated

### 2.6 Driver Mobile View

- **FR-DRV-01**: Mobile-optimized layout with large touch targets
- **FR-DRV-02**: List today's trips with project, material, quantity, status
- **FR-DRV-03**: Start Trip button for upcoming trips
- **FR-DRV-04**: Active trip view showing ETA, current location, and Arrived button
- **FR-DRV-05**: One-hand usage design with large buttons

### 2.7 Analytics

- **FR-ANL-01**: KPI cards: Total Deliveries, Revenue, Pending, Completed
- **FR-ANL-02**: Deliveries by project/vendor bar chart
- **FR-ANL-03**: Ticket status/material distribution donut chart
- **FR-ANL-04**: Weekly deliveries trend line/area chart
- **FR-ANL-05**: Monthly revenue line chart

### 2.8 Notifications

- **FR-NOT-01**: List all notifications with read/unread status
- **FR-NOT-02**: Mark individual notifications as read
- **FR-NOT-03**: Mark all as read button
- **FR-NOT-04**: Color-coded notification types (success, info, warning, error)
- **FR-NOT-05**: Notification dropdown in the top navbar with unread count badge

### 2.9 Organizations

- **FR-ORG-01**: Card grid view of all organizations
- **FR-ORG-02**: Search functionality
- **FR-ORG-03**: Add Organization modal with name and type fields
- **FR-ORG-04**: Display organization type, user count, and active/inactive status

### 2.10 Trucks

- **FR-TRK-01**: Table view of all trucks with fleet, driver, status, speed, last updated
- **FR-TRK-02**: Filter by status
- **FR-TRK-03**: Track button linking to live tracking page

### 2.11 Materials

- **FR-MAT-01**: Table view of materials with category, unit, quantity, vendor, status
- **FR-MAT-02**: Search by name or category
- **FR-MAT-03**: Color-coded stock levels (green=available, amber=low, red=out of stock)

### 2.12 Projects

- **FR-PRJ-01**: Card grid view of projects
- **FR-PRJ-02**: Display progress bar, work zones count, tickets count
- **FR-PRJ-03**: Show location, start/end dates
- **FR-PRJ-04**: Create project modal

### 2.13 Work Zones

- **FR-WZ-01**: Table view of work zones with project, supervisor, deliveries, status
- **FR-WZ-02**: Search functionality

### 2.14 Fleets

- **FR-FL-01**: Card grid view of fleets
- **FR-FL-02**: Display truck count and organization

### 2.15 Settings

- **FR-SET-01**: General settings: company name, timezone, language
- **FR-SET-02**: Notification preferences (push, email)
- **FR-SET-03**: Save settings button

### 2.16 Profile

- **FR-PRF-01**: Avatar with initials
- **FR-PRF-02**: Personal information form (name, email, phone)
- **FR-PRF-03**: Change password form
- **FR-PRF-04**: Save profile button

## 3. Non-Functional Requirements

### 3.1 Performance

- **NFR-PERF-01**: Initial page load shall complete within 3 seconds on broadband
- **NFR-PERF-02**: Charts and maps shall render within 1 second
- **NFR-PERF-03**: Production bundle shall be code-split for lazy loading

### 3.2 Responsive Design

- **NFR-RES-01**: Desktop layout: full sidebar, tables, charts (>= 1024px)
- **NFR-RES-02**: Tablet layout: collapsible sidebar, adaptive grid (768px - 1023px)
- **NFR-RES-03**: Mobile layout: simplified views, touch-friendly buttons (< 768px)
- **NFR-RES-04**: Driver page shall be fully optimized for mobile one-hand usage

### 3.3 Accessibility

- **NFR-A11Y-01**: All interactive elements shall be keyboard navigable
- **NFR-A11Y-02**: Color contrast shall meet WCAG 2.1 AA standards
- **NFR-A11Y-03**: Form inputs shall have associated labels

### 3.4 Browser Support

- **NFR-BRW-01**: Chrome >= 100
- **NFR-BRW-02**: Firefox >= 100
- **NFR-BRW-03**: Safari >= 15
- **NFR-BRW-04**: Edge >= 100

### 3.5 Security

- **NFR-SEC-01**: Auth tokens shall be stored securely (httpOnly cookie preferred)
- **NFR-SEC-02**: No secrets or API keys shall be committed to source control
- **NFR-SEC-03**: API requests shall include auth headers via Axios interceptors

### 3.6 Maintainability

- **NFR-MNT-01**: All components shall be typed with TypeScript
- **NFR-MNT-02**: Reusable components shall follow single-responsibility principle
- **NFR-MNT-03**: Page components shall be organized by feature domain
- **NFR-MNT-04**: Mock data shall be centralized in `lib/mockData.ts`

## 4. Technical Requirements

### 4.1 Runtime

| Requirement | Version |
|------------|---------|
| Node.js | >= 18 |
| npm | >= 9 |
| Browser | Modern evergreen browsers |

### 4.2 Dependencies

| Package | Purpose |
|---------|---------|
| react, react-dom | UI framework |
| typescript | Type safety |
| vite | Build tool and dev server |
| tailwindcss | Utility-first CSS |
| react-router-dom | Client-side routing |
| recharts | Chart library |
| react-leaflet, leaflet | Map rendering |
| axios | HTTP client |
| lucide-react | Icon library |
| react-hook-form, zod | Form handling and validation |
| @tanstack/react-query | Server state management |
| @tanstack/react-table | Table primitive |
| framer-motion | Animations |
| clsx, tailwind-merge | Class name utilities |
| date-fns | Date formatting |
| class-variance-authority | Component variant utilities |

### 4.3 Backend Integration

- The frontend communicates with a **Django REST Framework** backend
- API base URL: configured via Vite proxy (`/api` -> `http://localhost:8000`)
- Authentication via JWT or session tokens

## 5. Design Requirements

### 5.1 Visual Style

- Clean, professional enterprise aesthetic (inspired by SAP Fiori, Salesforce, Monday.com)
- Light theme with Inter font family
- Color palette: Blue (#2563EB), Emerald (#10B981), Amber (#F59E0B), Red (#EF4444)
- Rounded corners (12px cards, 8px buttons/inputs)
- Subtle shadows and borders
- Smooth fade/slide animations

### 5.2 Layout

- Left collapsible sidebar (68px collapsed, 256px expanded)
- Fixed top navigation bar with search, notifications, and profile
- Content area with consistent padding (24px)

## 6. Acceptance Criteria

1. All 16 pages render correctly without errors
2. Navigation between all routes works without full-page reloads
3. Login flow stores auth state and protects routes
4. Dashboard displays all charts and widgets with mock data
5. Tables support search and filter operations
6. Forms validate required fields
7. Maps render with truck markers
8. Responsive layout works on mobile, tablet, and desktop
9. Production build completes without TypeScript errors
10. Lint passes without critical errors
