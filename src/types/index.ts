export interface Organization {
  id: number;
  name: string;
  org_type: "vendor" | "contractor" | "government" | "internal" | "dot";
  status: "active" | "inactive";
  users_count?: number;
  contact_email?: string;
  contact_phone?: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "admin" | "manager" | "dispatcher" | "driver" | "qc" | "viewer" | "dot" | "contractor" | "vendor" | "inspector";
  organization: Organization;
  phone?: string;
  avatar?: string;
  account_status?: "pending" | "active" | "rejected";
}

export interface Project {
  id: number;
  name: string;
  code: string;
  description: string;
  status: "active" | "completed" | "on_hold";
  progress?: number;
  work_zones_count?: number;
  tickets_count?: number;
  start_date: string;
  end_date?: string;
  location: string;
}

export interface WorkZone {
  id: number;
  name: string;
  project: Project;
  latitude?: number;
  longitude?: number;
  deliveries_count?: number;
}

export interface Fleet {
  id: number;
  name: string;
  trucks_count?: number;
  organization: Organization;
}

export interface Truck {
  id: number;
  truck_number: string;
  vin?: string;
  fleet: Fleet;
  driver?: User;
  status: "idle" | "in_transit" | "loading" | "maintenance";
  current_latitude?: number;
  current_longitude?: number;
  speed?: number;
  eta?: string;
  last_updated: string;
  created_at?: string;
}

export interface Material {
  id: number;
  name: string;
  category: string;
  unit: string;
  available_quantity: number;
  low_stock_threshold?: number;
  organization?: Organization;
  status: "available" | "low" | "out_of_stock";
}

export interface ETicket {
  id: number;
  ticket_number: string;
  project: Project;
  work_zone: WorkZone;
  material: Material;
  quantity: number;
  unit: string;
  assigned_vendor?: Organization;
  raised_by?: User;
  status: "open" | "assigned" | "resolved" | "cancelled";
  notes?: string;
  created_at: string;
  updated_at: string;
  assigned_at?: string;
  resolved_at?: string;
  cancelled_at?: string;
}

export interface DeliveryTicket {
  id: string;
  ticket_number: string;
  truck: Truck;
  driver: User;
  supplier: Organization;
  project: Project;
  work_zone?: WorkZone;
  material: Material;
  e_ticket?: ETicket;
  quantity: number;
  unit: string;
  status: "created" | "in_transit" | "arrived" | "accepted" | "billed";
  gps_latitude?: number;
  gps_longitude?: number;
  speed?: number;
  eta?: string;
  qc_notes?: string;
  accepted_quantity?: number;
  accepted_by?: User;
  created_at: string;
  updated_at: string;
  started_at?: string;
  arrived_at?: string;
  accepted_at?: string;
  billed_at?: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  read: boolean;
  created_at: string;
  link?: string;
}

export interface TimelineEvent {
  id: number;
  status: string;
  description: string;
  timestamp: string;
  user?: string;
}

export interface AuditLog {
  id: number;
  action: string;
  user: string;
  actor_name?: string;
  details: string;
  timestamp: string;
  old_status?: string;
  new_status?: string;
}
