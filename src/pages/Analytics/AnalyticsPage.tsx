import { Card, StatsCard } from "@/components/ui";
import { Truck, DollarSign, Clock, CheckCircle, Loader2 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area,
} from "recharts";
import {
  useAnalyticsSummary,
  useAnalyticsDeliveriesByProject,
  useAnalyticsVendorPerformance,
  useAnalyticsMaterialUsage,
  useAnalyticsRevenueMonthly,
  useAnalyticsWeeklyDeliveries,
} from "@/api/hooks";

const COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

export default function AnalyticsPage() {
  const { data: summary, isLoading } = useAnalyticsSummary();
  const { data: deliveriesByProject = [] } = useAnalyticsDeliveriesByProject();
  const { data: vendorPerf = [] } = useAnalyticsVendorPerformance();
  const { data: materialUsage = [] } = useAnalyticsMaterialUsage();
  const { data: revenue = [] } = useAnalyticsRevenueMonthly();
  const { data: weeklyDel = [] } = useAnalyticsWeeklyDeliveries();

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text">Analytics</h1>
        <p className="text-sm text-text-secondary">Performance insights and trends</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Deliveries" value={summary?.total_deliveries ?? 0} icon={<Truck className="h-6 w-6" />} change={`${summary?.completed ?? 0} completed`} changeType="positive" color="blue" />
        <StatsCard title="Revenue" value={`₹${((summary?.revenue ?? 0) / 100000).toFixed(1)}L`} icon={<DollarSign className="h-6 w-6" />} change="this month" changeType="positive" color="green" />
        <StatsCard title="Pending" value={summary?.pending ?? 0} icon={<Clock className="h-6 w-6" />} change={`${summary?.urgent ?? 0} urgent`} changeType="negative" color="amber" />
        <StatsCard title="Completed" value={summary?.completed ?? 0} icon={<CheckCircle className="h-6 w-6" />} change={`${summary?.completion_rate ?? 0}% rate`} changeType="positive" color="green" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-semibold text-text">Deliveries by Project</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveriesByProject} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                <Legend />
                <Bar dataKey="deliveries" fill="#2563EB" radius={[4, 4, 0, 0]} name="Total" />
                <Bar dataKey="onTime" fill="#10B981" radius={[4, 4, 0, 0]} name="On Time" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 font-semibold text-text">Material Usage Distribution</h3>
          <div className="flex items-center gap-6">
            <div className="h-72 w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={materialUsage} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={4}>
                    {materialUsage.map((_: unknown, index: number) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 space-y-3">
              {materialUsage.map((item: { name: string; value: number }, index: number) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-text">{item.name}</p>
                    <p className="text-[10px] text-text-secondary">{item.value}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-semibold text-text">Weekly Deliveries Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyDel}>
                <defs>
                  <linearGradient id="colorDel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                <Area type="monotone" dataKey="deliveries" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorDel)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 font-semibold text-text">Monthly Revenue</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v / 1000}K`} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E2E8F0" }} formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]} />
                <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} dot={{ fill: "#10B981", strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
