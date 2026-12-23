import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/api/client";
import type {
  ETicket,
  DeliveryTicket,
  Project,
  Truck,
  Material,
  Organization,
  Fleet,
  Notification,
  WorkZone,
  User,
} from "@/types";

// DRF paginated response shape
interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ─── Auth ───────────────────────────────────────────
export function apiLogin(username: string, password: string) {
  return apiClient.post<{ access: string; refresh: string; user: User }>("/auth/login/", {
    username,
    password,
  });
}

export function apiRefresh(refresh: string) {
  return apiClient.post<{ access: string }>("/auth/refresh/", { refresh });
}

export function apiLogout(refresh: string) {
  return apiClient.post("/auth/logout/", { refresh });
}

export function apiGetMe() {
  return apiClient.get<User>("/auth/me/");
}

export function apiRegister(payload: Record<string, string | number | null>) {
  return apiClient.post<{ message: string; user: User }>("/auth/register/", payload);
}

export function apiGetPendingUsers() {
  return apiClient.get<User[]>("/auth/pending/");
}

export function apiApproveUser(userId: number) {
  return apiClient.post<{ message: string }>(`/auth/approve/${userId}/`);
}

export function apiRejectUser(userId: number) {
  return apiClient.post<{ message: string }>(`/auth/reject/${userId}/`);
}

// ─── E-Tickets ──────────────────────────────────────
export function useETickets(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["etickets", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<ETicket>>("/api/etickets/", { params });
      return data;
    },
  });
}

export function useETicket(id: number) {
  return useQuery({
    queryKey: ["eticket", id],
    queryFn: async () => {
      const { data } = await apiClient.get<ETicket>(`/api/etickets/${id}/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useETicketTimeline(id: number) {
  return useQuery({
    queryKey: ["eticketTimeline", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/etickets/${id}/timeline/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useETicketAuditLog(id: number) {
  return useQuery({
    queryKey: ["eticketAuditLog", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/etickets/${id}/audit-log/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateETicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<ETicket>) => {
      const { data } = await apiClient.post("/api/etickets/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["etickets"] }),
  });
}

export function useUpdateETicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<ETicket> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/etickets/${id}/`, payload);
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["etickets"] });
      qc.invalidateQueries({ queryKey: ["eticket", vars.id] });
    },
  });
}

export function useAssignETicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, vendor_id }: { id: number; vendor_id: number }) => {
      const { data } = await apiClient.post(`/api/etickets/${id}/assign/`, { vendor_id });
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["etickets"] });
      qc.invalidateQueries({ queryKey: ["eticket", vars.id] });
    },
  });
}

export function useResolveETicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { data } = await apiClient.post(`/api/etickets/${id}/resolve/`);
      return data;
    },
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["etickets"] });
      qc.invalidateQueries({ queryKey: ["eticket", id] });
    },
  });
}

export function useCancelETicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { data } = await apiClient.post(`/api/etickets/${id}/cancel/`);
      return data;
    },
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["etickets"] });
      qc.invalidateQueries({ queryKey: ["eticket", id] });
    },
  });
}

// ─── Delivery Tickets ───────────────────────────────
export function useDeliveryTickets(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["deliveries", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<DeliveryTicket>>("/api/deliveries/", { params });
      return data;
    },
  });
}

export function useDeliveryTicket(id: string) {
  return useQuery({
    queryKey: ["delivery", id],
    queryFn: async () => {
      const { data } = await apiClient.get<DeliveryTicket>(`/api/deliveries/${id}/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useDeliveryTimeline(id: string) {
  return useQuery({
    queryKey: ["deliveryTimeline", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/deliveries/${id}/timeline/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useDeliveryAuditLog(id: string) {
  return useQuery({
    queryKey: ["deliveryAuditLog", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/deliveries/${id}/audit-log/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<DeliveryTicket>) => {
      const { data } = await apiClient.post("/api/deliveries/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["deliveries"] }),
  });
}

export function useUpdateDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<DeliveryTicket> & { id: string }) => {
      const { data } = await apiClient.patch(`/api/deliveries/${id}/`, payload);
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["delivery", vars.id] });
    },
  });
}

export function useUpdateDeliveryLocation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, gps_latitude, gps_longitude, speed }: { id: string; gps_latitude: number; gps_longitude: number; speed?: number }) => {
      const { data } = await apiClient.post(`/api/deliveries/${id}/update-location/`, { gps_latitude, gps_longitude, speed });
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["delivery", vars.id] });
    },
  });
}

export function useStartDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.post(`/api/deliveries/${id}/start/`);
      return data;
    },
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["delivery", id] });
    },
  });
}

export function useArriveDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.post(`/api/deliveries/${id}/arrive/`);
      return data;
    },
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["delivery", id] });
    },
  });
}

export function useAcceptDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: { id: string; qc_notes?: string; accepted_quantity?: number }) => {
      const { data } = await apiClient.post(`/api/deliveries/${id}/accept/`, payload);
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["delivery", vars.id] });
    },
  });
}

export function useBillDelivery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.post(`/api/deliveries/${id}/bill/`);
      return data;
    },
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["delivery", id] });
    },
  });
}

export function useCreateDeliveryFromETicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ eticket_id, truck_id }: { eticket_id: number; truck_id: number }) => {
      const { data } = await apiClient.post(`/api/deliveries/from-eticket/`, { eticket_id, truck_id });
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["etickets"] });
    },
  });
}

// ─── Projects ───────────────────────────────────────
export function useProjects(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["projects", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Project>>("/api/projects/", { params });
      return data;
    },
  });
}

export function useProject(id: number) {
  return useQuery({
    queryKey: ["project", id],
    queryFn: async () => {
      const { data } = await apiClient.get<Project>(`/api/projects/${id}/`);
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Project>) => {
      const { data } = await apiClient.post("/api/projects/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

// ─── Work Zones ─────────────────────────────────────
export function useWorkZones(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["workZones", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<WorkZone>>("/api/workzones/", { params });
      return data;
    },
  });
}

export function useCreateWorkZone() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<WorkZone>) => {
      const { data } = await apiClient.post("/api/workzones/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workZones"] }),
  });
}

export function useUpdateWorkZone() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<WorkZone> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/workzones/${id}/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workZones"] }),
  });
}

export function useDeleteWorkZone() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/workzones/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workZones"] }),
  });
}

// ─── Trucks ─────────────────────────────────────────
export function useTrucks(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["trucks", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Truck>>("/api/trucks/", { params });
      return data;
    },
  });
}

export function useCreateTruck() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Truck>) => {
      const { data } = await apiClient.post("/api/trucks/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["trucks"] }),
  });
}

export function useUpdateTruck() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<Truck> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/trucks/${id}/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["trucks"] }),
  });
}

export function useDeleteTruck() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/trucks/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["trucks"] }),
  });
}

export function useAssignTruckDriver() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, driver_id }: { id: number; driver_id: number }) => {
      const { data } = await apiClient.patch(`/api/trucks/${id}/assign-driver/`, { driver_id });
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["trucks"] }),
  });
}

export function useTruckLiveLocations() {
  return useQuery({
    queryKey: ["truckLive"],
    queryFn: async () => {
      const { data } = await apiClient.get("/api/trucks/live/");
      return data;
    },
    refetchInterval: 5000,
  });
}

export function useTruckLocation(id: number) {
  return useQuery({
    queryKey: ["truckLocation", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/trucks/${id}/location/`);
      return data;
    },
    enabled: !!id,
    refetchInterval: 3000,
  });
}

export function useTruckETA(id: number) {
  return useQuery({
    queryKey: ["truckETA", id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/trucks/${id}/eta-to-workzone/`);
      return data;
    },
    enabled: !!id,
  });
}

// ─── Materials ──────────────────────────────────────
export function useMaterials(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["materials", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Material>>("/api/materials/", { params });
      return data;
    },
  });
}

export function useCreateMaterial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Material>) => {
      const { data } = await apiClient.post("/api/materials/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["materials"] }),
  });
}

export function useUpdateMaterial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<Material> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/materials/${id}/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["materials"] }),
  });
}

export function useDeleteMaterial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/materials/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["materials"] }),
  });
}

// ─── Organizations ──────────────────────────────────
export function useOrganizations(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["organizations", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Organization>>("/api/organizations/", { params });
      return data;
    },
  });
}

export function useCreateOrganization() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Organization>) => {
      const { data } = await apiClient.post("/api/organizations/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["organizations"] }),
  });
}

export function useUpdateOrganization() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<Organization> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/organizations/${id}/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["organizations"] }),
  });
}

export function useDeleteOrganization() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/organizations/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["organizations"] }),
  });
}

// ─── Fleets ─────────────────────────────────────────
export function useFleets(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["fleets", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Fleet>>("/api/fleets/", { params });
      return data;
    },
  });
}

export function useCreateFleet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Fleet>) => {
      const { data } = await apiClient.post("/api/fleets/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fleets"] }),
  });
}

export function useUpdateFleet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<Fleet> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/fleets/${id}/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fleets"] }),
  });
}

export function useDeleteFleet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/fleets/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fleets"] }),
  });
}

// ─── Driver ─────────────────────────────────────────
export function useDriverTickets() {
  return useQuery({
    queryKey: ["driverTickets"],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<DeliveryTicket>>("/api/driver/tickets/");
      return data;
    },
  });
}

export function useDriverStartTrip() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.post(`/api/driver/tickets/${id}/start/`);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["driverTickets"] }),
  });
}

export function useDriverArriveTrip() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, gps_latitude, gps_longitude }: { id: string; gps_latitude?: number; gps_longitude?: number }) => {
      const { data } = await apiClient.post(`/api/driver/tickets/${id}/arrive/`, { gps_latitude, gps_longitude });
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["driverTickets"] }),
  });
}

// ─── Notifications ──────────────────────────────────
export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<Notification>>("/api/notifications/");
      return data;
    },
  });
}

export function useUnreadNotificationCount() {
  return useQuery({
    queryKey: ["unreadCount"],
    queryFn: async () => {
      const { data } = await apiClient.get<{ count: number }>("/api/notifications/unread-count/");
      return data.count;
    },
    refetchInterval: 30000,
  });
}

export function useMarkNotificationRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.post(`/api/notifications/${id}/mark-read/`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
      qc.invalidateQueries({ queryKey: ["unreadCount"] });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await apiClient.post("/api/notifications/mark-all-read/");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
      qc.invalidateQueries({ queryKey: ["unreadCount"] });
    },
  });
}

// ─── Dashboard ──────────────────────────────────────
export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/stats/");
      return data;
    },
  });
}

export function useDashboardDeliveryChart() {
  return useQuery({
    queryKey: ["dashboardDeliveryChart"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/delivery-chart/");
      return data;
    },
  });
}

export function useDashboardProjectChart() {
  return useQuery({
    queryKey: ["dashboardProjectChart"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/project-chart/");
      return data;
    },
  });
}

export function useDashboardWeeklyTrend() {
  return useQuery({
    queryKey: ["dashboardWeeklyTrend"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/weekly-trend/");
      return data;
    },
  });
}

export function useDashboardRecentActivity() {
  return useQuery({
    queryKey: ["dashboardRecentActivity"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/recent-activity/");
      return data;
    },
  });
}

export function useDashboardTodayDeliveries() {
  return useQuery({
    queryKey: ["dashboardTodayDeliveries"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/today-deliveries/");
      return data;
    },
  });
}

export function useDashboardPendingTickets() {
  return useQuery({
    queryKey: ["dashboardPendingTickets"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard/pending-tickets/");
      return data;
    },
  });
}

// ─── Analytics ──────────────────────────────────────
export function useAnalyticsSummary() {
  return useQuery({
    queryKey: ["analyticsSummary"],
    queryFn: async () => {
      const { data } = await apiClient.get("/analytics/summary/");
      return data;
    },
  });
}

export function useAnalyticsDeliveriesByProject() {
  return useQuery({
    queryKey: ["analyticsDeliveriesByProject"],
    queryFn: async () => {
      const { data } = await apiClient.get("/analytics/deliveries-by-project/");
      return data;
    },
  });
}

export function useAnalyticsVendorPerformance() {
  return useQuery({
    queryKey: ["analyticsVendorPerformance"],
    queryFn: async () => {
      const { data } = await apiClient.get("/analytics/vendor-performance/");
      return data;
    },
  });
}

export function useAnalyticsMaterialUsage() {
  return useQuery({
    queryKey: ["analyticsMaterialUsage"],
    queryFn: async () => {
      const { data } = await apiClient.get("/analytics/material-usage/");
      return data;
    },
  });
}

export function useAnalyticsRevenueMonthly() {
  return useQuery({
    queryKey: ["analyticsRevenueMonthly"],
    queryFn: async () => {
      const { data } = await apiClient.get("/analytics/revenue-monthly/");
      return data;
    },
  });
}

export function useAnalyticsWeeklyDeliveries() {
  return useQuery({
    queryKey: ["analyticsWeeklyDeliveries"],
    queryFn: async () => {
      const { data } = await apiClient.get("/analytics/weekly-deliveries/");
      return data;
    },
  });
}

// ─── Users ──────────────────────────────────────────
export function useUsers(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["users", params],
    queryFn: async () => {
      const { data } = await apiClient.get<PaginatedResponse<User>>("/api/users/", { params });
      return data;
    },
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<User> & { password?: string }) => {
      const { data } = await apiClient.post("/api/users/", payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: Partial<User> & { id: number }) => {
      const { data } = await apiClient.patch(`/api/users/${id}/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/users/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...payload }: { id: number; first_name?: string; last_name?: string; phone?: string; email?: string }) => {
      const { data } = await apiClient.patch(`/api/users/${id}/profile/`, payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async ({ id, old_password, new_password }: { id: number; old_password: string; new_password: string }) => {
      const { data } = await apiClient.post(`/api/users/${id}/change-password/`, { old_password, new_password });
      return data;
    },
  });
}

// ─── Attachments ────────────────────────────────────
export function useUploadAttachment() {
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await apiClient.post("/api/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    },
  });
}

export function useDeleteAttachment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/api/upload/${id}/`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attachments"] }),
  });
}
