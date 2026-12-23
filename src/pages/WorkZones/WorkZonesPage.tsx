import { useState, useMemo } from "react";
import { Card, Badge, Button, SearchInput } from "@/components/ui";
import { Plus, MapPin, Loader2 } from "lucide-react";
import { useWorkZones } from "@/api/hooks";

export default function WorkZonesPage() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useWorkZones();
  const zones = data?.results ?? [];

  const filtered = useMemo(() => {
    return zones.filter((zone) => search === "" || zone.name.toLowerCase().includes(search.toLowerCase()));
  }, [zones, search]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Work Zones</h1>
          <p className="text-sm text-text-secondary">Active construction and work zones</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4" /> Add Work Zone</Button>
      </div>

      <Card className="!p-4">
        <SearchInput placeholder="Search work zones..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </Card>

      <Card>
        {isLoading ? (
          <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {["Project", "Zone", "Status"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((zone) => (
                  <tr key={zone.id} className="hover:bg-surface-dark transition-colors">
                    <td className="whitespace-nowrap px-4 py-3"><span className="font-medium text-text">{zone.project?.code}</span><p className="text-xs text-text-secondary">{zone.project?.name}</p></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{zone.name}</td>
                    <td className="whitespace-nowrap px-4 py-3"><Badge variant="active" /></td>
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
