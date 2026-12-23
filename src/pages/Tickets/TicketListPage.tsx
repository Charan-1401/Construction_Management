import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Badge, Button, SearchInput, Select } from "@/components/ui";
import { Plus, Eye, Download, Loader2 } from "lucide-react";
import { useDeliveryTickets } from "@/api/hooks";

const statusFilters = [
  { label: "All Status", value: "all" },
  { label: "Created", value: "created" },
  { label: "In Transit", value: "in_transit" },
  { label: "Arrived", value: "arrived" },
  { label: "Accepted", value: "accepted" },
  { label: "Billed", value: "billed" },
];

export default function TicketListPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const params: Record<string, string | number> = {};
  if (statusFilter !== "all") params.status = statusFilter;
  if (search) params.search = search;
  const { data, isLoading } = useDeliveryTickets(params);
  const tickets = data?.results ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Delivery Tickets</h1>
          <p className="text-sm text-text-secondary">Track and manage deliveries</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export</Button>
          <Link to="/tickets/new"><Button size="sm"><Plus className="h-4 w-4" /> New Delivery</Button></Link>
        </div>
      </div>

      <Card className="!p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex-1"><SearchInput placeholder="Search by ticket, truck, driver..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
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
                  {["Ticket", "Truck", "Driver", "Vendor", "Project", "Material", "Quantity", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-surface-dark transition-colors">
                    <td className="whitespace-nowrap px-4 py-3"><span className="font-semibold text-primary">{ticket.ticket_number}</span></td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{ticket.truck?.truck_number}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{ticket.driver?.first_name} {ticket.driver?.last_name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{ticket.supplier?.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{ticket.project?.code}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text-secondary">{ticket.material?.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-text">{ticket.quantity} {ticket.unit}</td>
                    <td className="whitespace-nowrap px-4 py-3"><Badge variant={ticket.status as any} /></td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <Link to={`/tickets/${ticket.id}`}><Button variant="ghost" size="sm"><Eye className="h-4 w-4" /> View</Button></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {tickets.length === 0 && <div className="py-12 text-center text-sm text-text-secondary">No deliveries found.</div>}
          </div>
        )}
      </Card>
    </div>
  );
}
