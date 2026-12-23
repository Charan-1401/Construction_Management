import type { ETicket, DeliveryTicket, Project, Truck, Material, Organization, Notification, Fleet, WorkZone } from "@/types";

export const mockProjects: Project[] = [
  { id: 1, name: "NH44 Highway Expansion", code: "NH44", description: "Major highway expansion project covering 120km stretch", status: "active", progress: 68, work_zones_count: 5, tickets_count: 42, start_date: "2025-01-15", end_date: "2026-06-30", location: "Hyderabad - Bangalore Corridor" },
  { id: 2, name: "Ring Road Phase 2", code: "RR2", description: "Urban ring road construction phase 2", status: "active", progress: 45, work_zones_count: 3, tickets_count: 28, start_date: "2025-03-01", location: "Hyderabad Outer Ring" },
  { id: 3, name: "Mumbai Pune Expressway", code: "MPE", description: "Expressway widening and modernization", status: "active", progress: 82, work_zones_count: 4, tickets_count: 55, start_date: "2024-08-10", end_date: "2025-12-31", location: "Mumbai - Pune" },
  { id: 4, name: "Delhi Metro Extension", code: "DME", description: "Metro line extension to Noida", status: "on_hold", progress: 30, work_zones_count: 2, tickets_count: 15, start_date: "2025-06-01", location: "Delhi NCR" },
];

export const mockWorkZones: WorkZone[] = [
  { id: 1, name: "Zone A - KM 45-60", project: mockProjects[0], supervisor: { id: 1, username: "john.d", email: "john@demo.com", first_name: "John", last_name: "Doe", role: "manager" as const, organization: { id: 1, name: "ABC Vendors", type: "vendor", status: "active", users_count: 12 } }, deliveries_count: 24, status: "active", latitude: 17.385, longitude: 78.4867 },
  { id: 2, name: "Zone B - KM 60-75", project: mockProjects[0], supervisor: { id: 2, username: "sarah.m", email: "sarah@demo.com", first_name: "Sarah", last_name: "Miller", role: "dispatcher" as const, organization: { id: 1, name: "ABC Vendors", type: "vendor", status: "active", users_count: 12 } }, deliveries_count: 18, status: "active", latitude: 17.42, longitude: 78.50 },
  { id: 3, name: "Zone C - KM 75-90", project: mockProjects[0], supervisor: { id: 1, username: "john.d", email: "john@demo.com", first_name: "John", last_name: "Doe", role: "manager" as const, organization: { id: 1, name: "ABC Vendors", type: "vendor", status: "active", users_count: 12 } }, deliveries_count: 12, status: "active", latitude: 17.45, longitude: 78.53 },
];

export const mockOrganizations: Organization[] = [
  { id: 1, name: "ABC Vendors", type: "vendor", status: "active", users_count: 12 },
  { id: 2, name: "Highway Builders Inc", type: "contractor", status: "active", users_count: 45 },
  { id: 3, name: "NHAI Government", type: "government", status: "active", users_count: 8 },
  { id: 4, name: "Metro Construction Ltd", type: "contractor", status: "active", users_count: 32 },
  { id: 5, name: "Asphalt Suppliers Co", type: "vendor", status: "inactive", users_count: 6 },
];

export const mockMaterials: Material[] = [
  { id: 1, name: "Hot Mix Asphalt", category: "Bituminous", unit: "Tons", available_quantity: 2450, vendor: mockOrganizations[0], status: "available" },
  { id: 2, name: "Portland Cement", category: "Cementitious", unit: "Bags", available_quantity: 890, vendor: mockOrganizations[4], status: "low" },
  { id: 3, name: "Crushed Aggregate", category: "Aggregate", unit: "Cubic Meters", available_quantity: 5200, vendor: mockOrganizations[0], status: "available" },
  { id: 4, name: "Rebar Steel", category: "Reinforcement", unit: "Tons", available_quantity: 120, vendor: mockOrganizations[1], status: "available" },
  { id: 5, name: "Ready Mix Concrete", category: "Concrete", unit: "Cubic Meters", available_quantity: 0, vendor: mockOrganizations[4], status: "out_of_stock" },
];

export const mockFleets: Fleet[] = [
  { id: 1, name: "Fleet Alpha", trucks_count: 15, organization: mockOrganizations[0], status: "active" },
  { id: 2, name: "Fleet Beta", trucks_count: 12, organization: mockOrganizations[1], status: "active" },
  { id: 3, name: "Fleet Gamma", trucks_count: 15, organization: mockOrganizations[0], status: "active" },
];

export const mockTrucks: Truck[] = [
  { id: 1, truck_number: "TG-09-A-1234", fleet: mockFleets[0], driver: { id: 10, username: "driver1", email: "driver1@demo.com", first_name: "Rajesh", last_name: "Kumar", role: "driver", organization: mockOrganizations[0] }, status: "in_transit", current_latitude: 17.395, current_longitude: 78.495, speed: 45, eta: "2026-07-10T14:30:00Z", last_updated: "2026-07-10T12:15:00Z" },
  { id: 2, truck_number: "TS-10-B-5678", fleet: mockFleets[1], driver: { id: 11, username: "driver2", email: "driver2@demo.com", first_name: "Suresh", last_name: "Patel", role: "driver", organization: mockOrganizations[1] }, status: "in_transit", current_latitude: 17.41, current_longitude: 78.51, speed: 38, eta: "2026-07-10T15:00:00Z", last_updated: "2026-07-10T12:10:00Z" },
  { id: 3, truck_number: "KA-01-C-9012", fleet: mockFleets[0], driver: { id: 12, username: "driver3", email: "driver3@demo.com", first_name: "Venkat", last_name: "Reddy", role: "driver", organization: mockOrganizations[0] }, status: "idle", current_latitude: 17.43, current_longitude: 78.47, speed: 0, last_updated: "2026-07-10T11:00:00Z" },
  { id: 4, truck_number: "MH-12-D-3456", fleet: mockFleets[1], driver: { id: 13, username: "driver4", email: "driver4@demo.com", first_name: "Anil", last_name: "Sharma", role: "driver", organization: mockOrganizations[1] }, status: "loading", current_latitude: 17.38, current_longitude: 78.52, last_updated: "2026-07-10T12:00:00Z" },
  { id: 5, truck_number: "DL-04-E-7890", fleet: mockFleets[2], status: "maintenance", last_updated: "2026-07-09T10:00:00Z" },
  { id: 6, truck_number: "TN-07-F-1122", fleet: mockFleets[2], driver: { id: 14, username: "driver5", email: "driver5@demo.com", first_name: "Priya", last_name: "Nair", role: "driver", organization: mockOrganizations[0] }, status: "in_transit", current_latitude: 17.37, current_longitude: 78.48, speed: 52, eta: "2026-07-10T13:45:00Z", last_updated: "2026-07-10T12:20:00Z" },
];

export const mockETickets: ETicket[] = [
  { id: 1001, ticket_number: "ET-1001", project: mockProjects[0], work_zone: mockWorkZones[0], material: mockMaterials[0], quantity: 150, unit: "Tons", vendor: mockOrganizations[0], status: "assigned", notes: "Priority delivery for Zone A resurfacing", created_at: "2026-07-08T09:00:00Z", updated_at: "2026-07-09T14:30:00Z", assigned_at: "2026-07-09T14:30:00Z" },
  { id: 1002, ticket_number: "ET-1002", project: mockProjects[0], work_zone: mockWorkZones[1], material: mockMaterials[2], quantity: 500, unit: "Cubic Meters", status: "open", created_at: "2026-07-09T10:00:00Z", updated_at: "2026-07-09T10:00:00Z" },
  { id: 1003, ticket_number: "ET-1003", project: mockProjects[1], work_zone: mockWorkZones[0], material: mockMaterials[1], quantity: 2000, unit: "Bags", vendor: mockOrganizations[4], status: "resolved", created_at: "2026-07-05T08:00:00Z", updated_at: "2026-07-08T16:00:00Z", resolved_at: "2026-07-08T16:00:00Z" },
  { id: 1004, ticket_number: "ET-1004", project: mockProjects[2], work_zone: mockWorkZones[2], material: mockMaterials[0], quantity: 300, unit: "Tons", vendor: mockOrganizations[0], status: "open", created_at: "2026-07-10T07:30:00Z", updated_at: "2026-07-10T07:30:00Z" },
  { id: 1005, ticket_number: "ET-1005", project: mockProjects[0], work_zone: mockWorkZones[0], material: mockMaterials[3], quantity: 50, unit: "Tons", vendor: mockOrganizations[1], status: "cancelled", notes: "Cancelled - project scope reduced", created_at: "2026-07-03T11:00:00Z", updated_at: "2026-07-06T09:00:00Z" },
  { id: 1006, ticket_number: "ET-1006", project: mockProjects[2], work_zone: mockWorkZones[1], material: mockMaterials[2], quantity: 800, unit: "Cubic Meters", vendor: mockOrganizations[0], status: "assigned", created_at: "2026-07-09T15:00:00Z", updated_at: "2026-07-10T08:00:00Z", assigned_at: "2026-07-10T08:00:00Z" },
  { id: 1007, ticket_number: "ET-1007", project: mockProjects[1], work_zone: mockWorkZones[2], material: mockMaterials[0], quantity: 120, unit: "Tons", status: "open", created_at: "2026-07-10T06:00:00Z", updated_at: "2026-07-10T06:00:00Z" },
  { id: 1008, ticket_number: "ET-1008", project: mockProjects[0], work_zone: mockWorkZones[1], material: mockMaterials[1], quantity: 1000, unit: "Bags", vendor: mockOrganizations[4], status: "assigned", created_at: "2026-07-08T13:00:00Z", updated_at: "2026-07-09T10:00:00Z", assigned_at: "2026-07-09T10:00:00Z" },
];

export const mockDeliveryTickets: DeliveryTicket[] = [
  { id: 1, ticket_number: "DT-2001", truck: mockTrucks[0], driver: mockTrucks[0].driver!, vendor: mockOrganizations[0], project: mockProjects[0], material: mockMaterials[0], quantity: 25, unit: "Tons", status: "in_transit", gps_latitude: 17.395, gps_longitude: 78.495, eta: "2026-07-10T14:30:00Z", created_at: "2026-07-10T08:00:00Z", updated_at: "2026-07-10T12:15:00Z" },
  { id: 2, ticket_number: "DT-2002", truck: mockTrucks[1], driver: mockTrucks[1].driver!, vendor: mockOrganizations[1], project: mockProjects[0], material: mockMaterials[2], quantity: 30, unit: "Cubic Meters", status: "arrived", gps_latitude: 17.41, gps_longitude: 78.51, created_at: "2026-07-10T07:00:00Z", updated_at: "2026-07-10T11:45:00Z" },
  { id: 3, ticket_number: "DT-2003", truck: mockTrucks[5], driver: mockTrucks[5].driver!, vendor: mockOrganizations[0], project: mockProjects[1], material: mockMaterials[0], quantity: 20, unit: "Tons", status: "created", created_at: "2026-07-10T10:00:00Z", updated_at: "2026-07-10T10:00:00Z" },
  { id: 4, ticket_number: "DT-2004", truck: mockTrucks[0], driver: mockTrucks[0].driver!, vendor: mockOrganizations[0], project: mockProjects[2], material: mockMaterials[0], quantity: 18, unit: "Tons", status: "billed", created_at: "2026-07-09T06:00:00Z", updated_at: "2026-07-10T09:00:00Z" },
  { id: 5, ticket_number: "DT-2005", truck: mockTrucks[1], driver: mockTrucks[1].driver!, vendor: mockOrganizations[1], project: mockProjects[0], material: mockMaterials[2], quantity: 28, unit: "Cubic Meters", status: "accepted", created_at: "2026-07-09T08:30:00Z", updated_at: "2026-07-10T10:00:00Z" },
];

export const mockNotifications: Notification[] = [
  { id: 1, title: "Vendor Assigned", message: "ABC Vendors assigned to ET-1001", type: "success", read: false, created_at: "2026-07-10T12:10:00Z", link: "/etickets/1001" },
  { id: 2, title: "Truck Arrived", message: "TS-10-B-5678 arrived at Zone A", type: "info", read: false, created_at: "2026-07-10T11:45:00Z", link: "/tickets/2002" },
  { id: 3, title: "QC Approved", message: "Delivery DT-2005 quality check passed", type: "success", read: true, created_at: "2026-07-10T10:00:00Z" },
  { id: 4, title: "Low Stock Alert", message: "Portland Cement stock below threshold", type: "warning", read: false, created_at: "2026-07-10T09:00:00Z" },
  { id: 5, title: "Delivery Completed", message: "DT-2004 has been billed successfully", type: "success", read: true, created_at: "2026-07-10T09:00:00Z" },
  { id: 6, title: "Ticket Cancelled", message: "ET-1005 has been cancelled", type: "error", read: true, created_at: "2026-07-06T09:00:00Z" },
  { id: 7, title: "New E-Ticket", message: "ET-1007 created for Ring Road Phase 2", type: "info", read: true, created_at: "2026-07-10T06:00:00Z" },
];

export const mockDashboardStats = {
  eTickets: 140,
  deliveries: 89,
  trucks: 42,
  delayed: 7,
};

export const mockDeliveryChartData = [
  { name: "Mon", completed: 12, pending: 5 },
  { name: "Tue", completed: 15, pending: 3 },
  { name: "Wed", completed: 9, pending: 8 },
  { name: "Thu", completed: 18, pending: 2 },
  { name: "Fri", completed: 14, pending: 6 },
  { name: "Sat", completed: 8, pending: 4 },
  { name: "Sun", completed: 5, pending: 2 },
];

export const mockProjectChartData = [
  { name: "NH44", value: 42, color: "#2563EB" },
  { name: "Ring Road", value: 28, color: "#10B981" },
  { name: "MPE", value: 55, color: "#F59E0B" },
  { name: "DME", value: 15, color: "#EF4444" },
];

export const mockWeeklyDeliveries = [
  { week: "W1", deliveries: 45 },
  { week: "W2", deliveries: 52 },
  { week: "W3", deliveries: 38 },
  { week: "W4", deliveries: 61 },
  { week: "W5", deliveries: 49 },
  { week: "W6", deliveries: 55 },
  { week: "W7", deliveries: 42 },
  { week: "W8", deliveries: 67 },
];

export const mockRecentActivities = [
  { id: 1, action: "E-Ticket ET-1004 created", user: "System", time: "2 hours ago", type: "info" as const },
  { id: 2, action: "Truck TG-09-A-1234 departed for Zone A", user: "Rajesh Kumar", time: "3 hours ago", type: "success" as const },
  { id: 3, action: "Delivery DT-2002 QC check passed", user: "QC Inspector", time: "4 hours ago", type: "success" as const },
  { id: 4, action: "Low stock alert for Portland Cement", user: "System", time: "5 hours ago", type: "warning" as const },
  { id: 5, action: "ET-1001 assigned to ABC Vendors", user: "Admin", time: "6 hours ago", type: "info" as const },
];
