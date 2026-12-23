import { useState } from "react";
import { Card, Badge, Button, SearchInput, Select } from "@/components/ui";
import { Plus, MapPin, Loader2 } from "lucide-react";
import { useTrucks } from "@/api/hooks";
import { formatDate } from "@/lib/utils";
import { Link } from "react-router-dom";

const statusFilters = [
  { label: "All Status", value: "all" },
  { label: "In Transit", value: "in_transit" },
  { label: "Idle", value: "idle" },
  { label: "Loading", value: "loading" },
  { label: "Maintenance", value: "maintenance" },
];

export default function TrucksPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const params: Record<string, string | number> = {};
  if (statusFilter !== "all") params.status = statusFilter;
  if (search) params.search = search;
  const { data, isLoading } = useTrucks(params);
  const trucks = data?.results ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Trucks</h1>
          <p className="text-sm text-text-secondary">Fleet vehicle management</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4" /> Add Truck</Button>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex-1"><SearchInput placeholder="Search trucks..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
          <Select options={statusFilters} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-44" />
        </div>
      </Card>

      <Card>
        {isLoading ? (
          <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {["Truck Number", "Fleet", "Driver", "Status", "Speed", "Last Updated", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {trucks.map((truck) => (
                  <tr key={truck.id} className="hover:bg-surface-dark transition-colors">
                    <td className="whitespace-nowrap px-4 py-3"><span className="font-semibold text-text">{truck.truck_number}</span></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{truck.fleet?.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{truck.driver ? `${truck.driver.first_name} ${truck.driver.last_name}` : "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3"><Badge variant={truck.status as any} /></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{truck.speed ? `${truck.speed} km/h` : "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{formatDate(truck.last_updated)}</td>
                    <td className="whitespace-nowrap px-4 py-3"><Link to="/tracking"><Button variant="ghost" size="sm"><MapPin className="h-4 w-4" /> Track</Button></Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
