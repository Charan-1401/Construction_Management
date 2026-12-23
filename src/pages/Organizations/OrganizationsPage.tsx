import { useState, useMemo } from "react";
import { Card, Badge, Button, SearchInput, Modal } from "@/components/ui";
import { Plus, Building2, Users, Loader2 } from "lucide-react";
import { useOrganizations } from "@/api/hooks";

export default function OrganizationsPage() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { data, isLoading } = useOrganizations();
  const orgs = data?.results ?? [];

  const filtered = useMemo(() => {
    return orgs.filter((org) => search === "" || org.name.toLowerCase().includes(search.toLowerCase()));
  }, [orgs, search]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Organizations</h1>
          <p className="text-sm text-text-secondary">Manage vendors, contractors, and partners</p>
        </div>
        <Button size="sm" onClick={() => setShowModal(true)}><Plus className="h-4 w-4" /> Add Organization</Button>
      </div>

      <Card className="!p-4">
        <SearchInput placeholder="Search organizations..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </Card>

      {isLoading ? (
        <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((org) => (
            <Card key={org.id} hover>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-3"><Building2 className="h-5 w-5 text-primary" /></div>
                  <div><h3 className="font-semibold text-text">{org.name}</h3><p className="text-xs text-text-secondary capitalize">{org.org_type}</p></div>
                </div>
                <Badge variant={org.status as any} />
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-text-secondary">
                <Users className="h-4 w-4" /><span>{org.users_count ?? 0} users</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Organization">
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-sm font-medium text-text">Name</label><input className="h-10 w-full rounded-lg border border-border px-3 text-sm" placeholder="Organization name" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-text">Type</label><select className="h-10 w-full rounded-lg border border-border px-3 text-sm"><option>Vendor</option><option>Contractor</option><option>Government</option></select></div>
          <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button><Button onClick={() => setShowModal(false)}>Add</Button></div>
        </div>
      </Modal>
    </div>
  );
}
