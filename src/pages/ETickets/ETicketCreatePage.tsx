import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Button, Input, Select, Textarea } from "@/components/ui";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useProjects, useWorkZones, useMaterials, useOrganizations, useCreateETicket } from "@/api/hooks";

export default function ETicketCreatePage() {
  const navigate = useNavigate();
  const { data: projectsPage } = useProjects();
  const { data: zonesPage } = useWorkZones();
  const { data: materialsPage } = useMaterials();
  const { data: orgsPage } = useOrganizations();
  const createMut = useCreateETicket();

  const projects = projectsPage?.results ?? [];
  const zones = zonesPage?.results ?? [];
  const materials = materialsPage?.results ?? [];
  const orgs = orgsPage?.results ?? [];

  const [form, setForm] = useState({ project: "", work_zone: "", material: "", quantity: "", unit: "Tons", assigned_vendor: "", notes: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMut.mutate(
      { ...form, project: Number(form.project), work_zone: Number(form.work_zone), material: Number(form.material), quantity: Number(form.quantity), assigned_vendor: form.assigned_vendor ? Number(form.assigned_vendor) : undefined } as any,
      { onSuccess: () => navigate("/etickets") }
    );
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/etickets")} className="rounded-lg p-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-text">New E-Ticket</h1>
          <p className="text-sm text-text-secondary">Create a new material request ticket</p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Project</label>
              <Select options={projects.map((p) => ({ label: p.name, value: String(p.id) }))} placeholder="Select project" value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Work Zone</label>
              <Select options={zones.map((z) => ({ label: z.name, value: String(z.id) }))} placeholder="Select work zone" value={form.work_zone} onChange={(e) => setForm({ ...form, work_zone: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Material</label>
              <Select options={materials.map((m) => ({ label: m.name, value: String(m.id) }))} placeholder="Select material" value={form.material} onChange={(e) => { const mat = materials.find((m) => m.id === Number(e.target.value)); setForm({ ...form, material: e.target.value, unit: mat?.unit || form.unit }); }} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Vendor</label>
              <Select options={orgs.filter((o) => o.org_type === "vendor").map((o) => ({ label: o.name, value: String(o.id) }))} placeholder="Select vendor (optional)" value={form.assigned_vendor} onChange={(e) => setForm({ ...form, assigned_vendor: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Quantity</label>
              <Input type="number" placeholder="Enter quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Unit</label>
              <Select options={[{ label: "Tons", value: "Tons" }, { label: "Cubic Meters", value: "Cubic Meters" }, { label: "Bags", value: "Bags" }, { label: "Kiloliters", value: "Kiloliters" }, { label: "Rolls", value: "Rolls" }]} value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text">Notes</label>
            <Textarea placeholder="Add any special instructions or notes..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <div className="flex items-center justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate("/etickets")}>Cancel</Button>
            <Button type="submit" disabled={createMut.isPending}>
              {createMut.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Ticket"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
