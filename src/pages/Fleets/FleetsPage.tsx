import { Card, Badge, Button } from "@/components/ui";
import { Plus, Truck, Building2, Loader2 } from "lucide-react";
import { useFleets } from "@/api/hooks";

export default function FleetsPage() {
  const { data, isLoading } = useFleets();
  const fleets = data?.results ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Fleets</h1>
          <p className="text-sm text-text-secondary">Manage vehicle fleets</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4" /> Add Fleet</Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {fleets.map((fleet) => (
            <Card key={fleet.id} hover>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-3"><Truck className="h-5 w-5 text-primary" /></div>
                  <div><h3 className="font-semibold text-text">{fleet.name}</h3><p className="text-xs text-text-secondary">{fleet.trucks_count ?? 0} trucks</p></div>
                </div>
                <Badge variant={fleet.status as any} />
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-text-secondary">
                <Building2 className="h-4 w-4" />{fleet.organization?.name}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
