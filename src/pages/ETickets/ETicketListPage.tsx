import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Card, Badge, Button, SearchInput, Select } from "@/components/ui";
import { Plus, Eye, Download, Loader2 } from "lucide-react";
import { useETickets } from "@/api/hooks";

const statusFilters = [
  { label: "All Status", value: "all" },
  { label: "Open", value: "open" },
  { label: "Assigned", value: "assigned" },
  { label: "Resolved", value: "resolved" },
  { label: "Cancelled", value: "cancelled" },
];

export default function ETicketListPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const params: Record<string, string | number> = {};
  if (statusFilter !== "all") params.status = statusFilter;
  if (search) params.search = search;
  const { data, isLoading } = useETickets(params);
  const tickets = data?.results ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">E-Tickets</h1>
          <p className="text-sm text-text-secondary">Manage material request tickets</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export</Button>
          <Link to="/etickets/new"><Button size="sm"><Plus className="h-4 w-4" /> New Ticket</Button></Link>
        </div>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex-1"><SearchInput placeholder="Search tickets..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
          <Select options={statusFilters} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-40" />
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
                  {["ID", "Project", "Work Zone", "Material", "Quantity", "Vendor", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-surface-dark transition-colors">
                    <td className="whitespace-nowrap px-4 py-3"><span className="font-semibold text-primary">{ticket.ticket_number}</span></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{ticket.project?.code}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{ticket.work_zone?.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{ticket.material?.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{ticket.quantity} {ticket.unit}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{ticket.assigned_vendor?.name || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3"><Badge variant={ticket.status as any} /></td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <Link to={`/etickets/${ticket.id}`}><Button variant="ghost" size="sm"><Eye className="h-4 w-4" /> View</Button></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {tickets.length === 0 && <div className="py-12 text-center text-sm text-text-secondary">No tickets found.</div>}
          </div>
        )}
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-sm text-text-secondary">Showing {tickets.length} of {data?.count ?? 0} tickets</p>
        </div>
      </Card>
    </div>
  );
}
