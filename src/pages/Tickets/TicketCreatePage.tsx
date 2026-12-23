import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Button, Input, Select, Textarea } from "@/components/ui";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useTrucks, useProjects, useMaterials, useOrganizations, useCreateDelivery } from "@/api/hooks";

export default function TicketCreatePage() {
  const navigate = useNavigate();
  const { data: trucksPage } = useTrucks();
  const { data: projectsPage } = useProjects();
  const { data: materialsPage } = useMaterials();
  const { data: orgsPage } = useOrganizations();
  const createMut = useCreateDelivery();

  const trucks = trucksPage?.results ?? [];
  const projects = projectsPage?.results ?? [];
  const materials = materialsPage?.results ?? [];
  const orgs = orgsPage?.results ?? [];

  const [form, setForm] = useState({ truck: "", driver: "", supplier: "", project: "", material: "", quantity: "", unit: "Tons" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMut.mutate(
      { ...form, truck: Number(form.truck), driver: Number(form.driver), supplier: Number(form.supplier), project: Number(form.project), material: Number(form.material), quantity: Number(form.quantity) } as any,
      { onSuccess: () => navigate("/tickets") }
    );
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/tickets")} className="rounded-lg p-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-text">New Delivery</h1>
          <p className="text-sm text-text-secondary">Create a new delivery ticket</p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Truck</label>
              <Select options={trucks.map((t) => ({ label: t.truck_number, value: String(t.id) }))} placeholder="Select truck" value={form.truck} onChange={(e) => setForm({ ...form, truck: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Project</label>
              <Select options={projects.map((p) => ({ label: p.name, value: String(p.id) }))} placeholder="Select project" value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Material</label>
              <Select options={materials.map((m) => ({ label: m.name, value: String(m.id) }))} placeholder="Select material" value={form.material} onChange={(e) => { const mat = materials.find((m) => m.id === Number(e.target.value)); setForm({ ...form, material: e.target.value, unit: mat?.unit || form.unit }); }} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Supplier</label>
              <Select options={orgs.map((o) => ({ label: o.name, value: String(o.id) }))} placeholder="Select supplier" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Quantity</label>
              <Input type="number" placeholder="Enter quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
            </div>
          </div>
          <div className="flex items-center justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate("/tickets")}>Cancel</Button>
            <Button type="submit" disabled={createMut.isPending}>
              {createMut.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Delivery"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
