import { useState, useMemo } from "react";
import { Card, Badge, Button, SearchInput } from "@/components/ui";
import { Plus, Package, Loader2 } from "lucide-react";
import { useMaterials } from "@/api/hooks";

export default function MaterialsPage() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useMaterials();
  const materials = data?.results ?? [];

  const filtered = useMemo(() => {
    return materials.filter((mat) => search === "" || mat.name.toLowerCase().includes(search.toLowerCase()));
  }, [materials, search]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Materials</h1>
          <p className="text-sm text-text-secondary">Track material inventory and availability</p>
        </div>
        <Button size="sm"><Plus className="h-4 w-4" /> Add Material</Button>
      </div>

      <Card className="!p-4">
        <SearchInput placeholder="Search materials..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </Card>

      <Card>
        {isLoading ? (
          <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {["Material", "Category", "Unit", "Available Qty", "Vendor", "Status"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((mat) => (
                  <tr key={mat.id} className="hover:bg-surface-dark transition-colors">
                    <td className="whitespace-nowrap px-4 py-3"><div className="flex items-center gap-2"><Package className="h-4 w-4 text-primary" /><span className="font-medium text-text">{mat.name}</span></div></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{mat.category}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{mat.unit}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-text"><span className={mat.available_quantity === 0 ? "text-danger" : mat.available_quantity < 200 ? "text-accent" : ""}>{Number(mat.available_quantity).toLocaleString()} {mat.unit}</span></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{mat.organization?.name || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3"><Badge variant={mat.status as any} /></td>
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
