import { Card, StatsCard, Badge } from "@/components/ui";
import {
  FileText,
  Truck,
  Clock,
  AlertTriangle,
  Activity,
  ArrowRight,
  Calendar,
  MapPin,
  Loader2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  useDashboardStats,
  useDashboardDeliveryChart,
  useDashboardProjectChart,
  useDashboardWeeklyTrend,
  useDashboardRecentActivity,
  useDashboardTodayDeliveries,
  useDashboardPendingTickets,
  useTrucks,
  useNotifications,
} from "@/api/hooks";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const truckIcon = new L.DivIcon({
  html: `<div style="background:#2563EB;color:white;border-radius:8px;padding:4px 8px;font-size:12px;white-space:nowrap;font-weight:600;">🚛</div>`,
  className: "",
  iconSize: [40, 28],
  iconAnchor: [20, 14],
});

const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: deliveryChart = [] } = useDashboardDeliveryChart();
  const { data: projectChart = [] } = useDashboardProjectChart();
  const { data: weeklyTrend = [] } = useDashboardWeeklyTrend();
  const { data: recentActivity = [] } = useDashboardRecentActivity();
  const { data: todayDeliveries = [] } = useDashboardTodayDeliveries();
  const { data: pendingTickets = [] } = useDashboardPendingTickets();
  const { data: trucksPage } = useTrucks({ status: "in_transit" });
  const { data: notifPage } = useNotifications();

  const activeTrucks = trucksPage?.results ?? [];
  const notifications = notifPage?.results ?? [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  if (statsLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Dashboard</h1>
          <p className="text-sm text-text-secondary">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Calendar className="h-4 w-4" />
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="E-Tickets" value={stats?.etickets?.total ?? 0} icon={<FileText className="h-6 w-6" />} change={`${stats?.etickets?.this_week ?? 0} this week`} changeType="positive" color="blue" />
        <StatsCard title="Deliveries" value={stats?.deliveries?.total ?? 0} icon={<Truck className="h-6 w-6" />} change={`${stats?.deliveries?.this_week ?? 0} this week`} changeType="positive" color="green" />
        <StatsCard title="Active Trucks" value={stats?.trucks?.in_transit ?? 0} icon={<Activity className="h-6 w-6" />} change={`${stats?.trucks?.idle ?? 0} idle`} changeType="neutral" color="amber" />
        <StatsCard title="Delayed" value={stats?.deliveries?.delayed ?? 0} icon={<AlertTriangle className="h-6 w-6" />} change="needs attention" changeType="negative" color="red" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text">Delivery Status</h3>
            <span className="text-xs text-text-secondary">This Week</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryChart} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }} />
                <Legend />
                <Bar dataKey="completed" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text">Project Breakdown</h3>
            <span className="text-xs text-text-secondary">By Tickets</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="h-72 w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={projectChart} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={4}>
                    {projectChart.map((_: unknown, index: number) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 space-y-3">
              {projectChart.map((p: { name: string; value: number }, index: number) => (
                <div key={p.name} className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text">{p.name}</p>
                    <p className="text-xs text-text-secondary">{p.value} tickets</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-text">Live Truck Map</h3>
          <button onClick={() => navigate("/tracking")} className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark">
            View Full Map <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="h-80 overflow-hidden rounded-xl">
          <MapContainer center={[17.4, 78.5]} zoom={11} style={{ height: "100%", width: "100%" }} scrollWheelZoom={false}>
            <TileLayer attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {activeTrucks.map((truck) => (
              <Marker key={truck.id} position={[truck.current_latitude || 17.4, truck.current_longitude || 78.5]} icon={truckIcon}>
                <Popup>
                  <div className="text-sm">
                    <p className="font-semibold">{truck.truck_number}</p>
                    <p className="text-gray-500">{truck.driver?.first_name} {truck.driver?.last_name}</p>
                    <p className="text-gray-500">Speed: {truck.speed} km/h</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text">Weekly Deliveries</h3>
            <span className="text-xs text-text-secondary">Last 8 weeks</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrend}>
                <defs>
                  <linearGradient id="colorDeliveries" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                <Area type="monotone" dataKey="deliveries" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorDeliveries)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text">Recent Activities</h3>
            <button onClick={() => navigate("/notifications")} className="text-sm font-medium text-primary hover:text-primary-dark">View all</button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((a: { id: number; action: string; user_name?: string; timestamp: string; entity?: string }) => (
              <div key={a.id} className="flex items-start gap-3 rounded-lg p-2 hover:bg-surface-dark transition-colors">
                <div className="mt-1 h-2 w-2 rounded-full flex-shrink-0 bg-primary" />
                <div className="flex-1">
                  <p className="text-sm text-text">{a.action} {a.entity}</p>
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span>{a.user_name || "System"}</span>
                    <span>•</span>
                    <span>{new Date(a.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
            {recentActivity.length === 0 && <p className="py-4 text-center text-sm text-text-secondary">No recent activity</p>}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card hover>
          <div className="mb-3 flex items-center gap-2">
            <div className="rounded-lg bg-secondary/10 p-2"><Truck className="h-5 w-5 text-secondary" /></div>
            <h3 className="font-semibold text-text">Today's Deliveries</h3>
          </div>
          <p className="text-3xl font-bold text-text">{todayDeliveries.length || 0}</p>
          <div className="mt-3 space-y-1">
            {todayDeliveries.slice(0, 3).map((d: { id: string; ticket_number: string; status: string }) => (
              <div key={d.id} className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">{d.ticket_number}</span>
                <Badge variant={d.status as any}>{d.status.replace(/_/g, " ")}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card hover>
          <div className="mb-3 flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2"><Clock className="h-5 w-5 text-primary" /></div>
            <h3 className="font-semibold text-text">Pending Tickets</h3>
          </div>
          <p className="text-3xl font-bold text-text">{pendingTickets.length || 0}</p>
          <div className="mt-3 space-y-1">
            {pendingTickets.slice(0, 3).map((t: { id: number; ticket_number: string; material?: string }) => (
              <div key={t.id} className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">{t.ticket_number}</span>
                <span className="text-text-secondary">{t.material || "—"}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card hover>
          <div className="mb-3 flex items-center gap-2">
            <div className="rounded-lg bg-accent/10 p-2"><Activity className="h-5 w-5 text-accent" /></div>
            <h3 className="font-semibold text-text">Active Trucks</h3>
          </div>
          <p className="text-3xl font-bold text-text">{activeTrucks.length}</p>
          <div className="mt-3 space-y-1">
            {activeTrucks.slice(0, 3).map((t) => (
              <div key={t.id} className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">{t.truck_number}</span>
                <span className="text-text-secondary">{t.speed ? `${t.speed} km/h` : "—"}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card hover>
          <div className="mb-3 flex items-center gap-2">
            <div className="rounded-lg bg-danger/10 p-2"><AlertTriangle className="h-5 w-5 text-danger" /></div>
            <h3 className="font-semibold text-text">Notifications</h3>
          </div>
          <p className="text-3xl font-bold text-text">{unreadCount}</p>
          <div className="mt-3 space-y-1">
            {notifications.filter((n) => !n.read).slice(0, 3).map((n) => (
              <div key={n.id} className="text-xs">
                <p className="text-text-secondary">{n.title}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
