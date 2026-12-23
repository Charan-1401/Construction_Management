import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import { Skeleton } from "@/components/ui/Skeleton";

const LoginPage = lazy(() => import("@/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("@/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("@/pages/ResetPasswordPage"));
const DashboardPage = lazy(() => import("@/pages/Dashboard/DashboardPage"));
const ETicketListPage = lazy(() => import("@/pages/ETickets/ETicketListPage"));
const ETicketDetailPage = lazy(() => import("@/pages/ETickets/ETicketDetailPage"));
const ETicketCreatePage = lazy(() => import("@/pages/ETickets/ETicketCreatePage"));
const TicketListPage = lazy(() => import("@/pages/Tickets/TicketListPage"));
const TicketDetailPage = lazy(() => import("@/pages/Tickets/TicketDetailPage"));
const TicketCreatePage = lazy(() => import("@/pages/Tickets/TicketCreatePage"));
const TrackingPage = lazy(() => import("@/pages/Trucks/TrackingPage"));
const DriverPage = lazy(() => import("@/pages/Driver/DriverPage"));
const AnalyticsPage = lazy(() => import("@/pages/Analytics/AnalyticsPage"));
const NotificationsPage = lazy(() => import("@/pages/Notifications/NotificationsPage"));
const OrganizationsPage = lazy(() => import("@/pages/Organizations/OrganizationsPage"));
const TrucksPage = lazy(() => import("@/pages/Trucks/TrucksPage"));
const MaterialsPage = lazy(() => import("@/pages/Materials/MaterialsPage"));
const ProjectsPage = lazy(() => import("@/pages/Projects/ProjectsPage"));
const WorkZonesPage = lazy(() => import("@/pages/WorkZones/WorkZonesPage"));
const FleetsPage = lazy(() => import("@/pages/Fleets/FleetsPage"));
const SettingsPage = lazy(() => import("@/pages/Settings/SettingsPage"));
const ProfilePage = lazy(() => import("@/pages/Settings/ProfilePage"));
const PendingApprovalsPage = lazy(() => import("@/pages/PendingApprovals/PendingApprovalsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function PageLoader() {
  return (
    <div className="space-y-6 p-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-64" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-72" />
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <LoginPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: "/register",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <RegisterPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: "/forgot-password",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <ForgotPasswordPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: "/reset-password",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <ResetPasswordPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <SuspenseWrapper><DashboardPage /></SuspenseWrapper> },
      { path: "etickets", element: <SuspenseWrapper><ETicketListPage /></SuspenseWrapper> },
      { path: "etickets/new", element: <SuspenseWrapper><ETicketCreatePage /></SuspenseWrapper> },
      { path: "etickets/:id", element: <SuspenseWrapper><ETicketDetailPage /></SuspenseWrapper> },
      { path: "tickets", element: <SuspenseWrapper><TicketListPage /></SuspenseWrapper> },
      { path: "tickets/new", element: <SuspenseWrapper><TicketCreatePage /></SuspenseWrapper> },
      { path: "tickets/:id", element: <SuspenseWrapper><TicketDetailPage /></SuspenseWrapper> },
      { path: "tracking", element: <SuspenseWrapper><TrackingPage /></SuspenseWrapper> },
      { path: "driver", element: <SuspenseWrapper><DriverPage /></SuspenseWrapper> },
      { path: "analytics", element: <SuspenseWrapper><AnalyticsPage /></SuspenseWrapper> },
      { path: "notifications", element: <SuspenseWrapper><NotificationsPage /></SuspenseWrapper> },
      { path: "organizations", element: <SuspenseWrapper><OrganizationsPage /></SuspenseWrapper> },
      { path: "trucks", element: <SuspenseWrapper><TrucksPage /></SuspenseWrapper> },
      { path: "materials", element: <SuspenseWrapper><MaterialsPage /></SuspenseWrapper> },
      { path: "projects", element: <SuspenseWrapper><ProjectsPage /></SuspenseWrapper> },
      { path: "workzones", element: <SuspenseWrapper><WorkZonesPage /></SuspenseWrapper> },
      { path: "fleets", element: <SuspenseWrapper><FleetsPage /></SuspenseWrapper> },
      { path: "settings", element: <SuspenseWrapper><SettingsPage /></SuspenseWrapper> },
      { path: "profile", element: <SuspenseWrapper><ProfilePage /></SuspenseWrapper> },
      { path: "pending-approvals", element: <SuspenseWrapper><PendingApprovalsPage /></SuspenseWrapper> },
    ],
  },
  {
    path: "*",
    element: (
      <SuspenseWrapper>
        <NotFoundPage />
      </SuspenseWrapper>
    ),
  },
]);
