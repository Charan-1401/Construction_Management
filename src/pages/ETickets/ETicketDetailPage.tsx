import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, Badge, Button, Timeline } from "@/components/ui";
import { ArrowLeft, UserPlus, CheckCircle, XCircle, FileText, MapPin, Package, Hash, Loader2 } from "lucide-react";
import { useETicket, useETicketTimeline, useETicketAuditLog, useAssignETicket, useResolveETicket, useCancelETicket } from "@/api/hooks";
import { formatDate } from "@/lib/utils";

export default function ETicketDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ticketId = Number(id);
  const { data: ticket, isLoading } = useETicket(ticketId);
  const { data: timeline = [] } = useETicketTimeline(ticketId);
  const { data: auditLogs = [] } = useETicketAuditLog(ticketId);
  const assignMut = useAssignETicket();
  const resolveMut = useResolveETicket();
  const cancelMut = useCancelETicket();

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (!ticket) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-lg text-text-secondary">Ticket not found</p>
        <Link to="/etickets" className="mt-4 text-sm text-primary hover:text-primary-dark">Back to E-Tickets</Link>
      </div>
    );
  }

  const timelineEvents = timeline.map((t: { status: string; description: string; timestamp: string }) => ({
    status: t.status,
    description: t.description,
    timestamp: formatDate(t.timestamp),
    completed: true,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/etickets")} className="rounded-lg p-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-text">{ticket.ticket_number}</h1>
            <Badge variant={ticket.status as any} />
          </div>
          <p className="text-sm text-text-secondary">Created {formatDate(ticket.created_at)}</p>
        </div>
        <div className="flex items-center gap-2">
          {ticket.status === "open" && (
            <Button size="sm" onClick={() => assignMut.mutate({ id: ticketId, vendor_id: ticket.assigned_vendor?.id || 0 })}>
              <UserPlus className="h-4 w-4" /> Assign Vendor
            </Button>
          )}
          {(ticket.status === "assigned" || ticket.status === "open") && (
            <>
              <Button variant="secondary" size="sm" onClick={() => resolveMut.mutate(ticketId)}>
                <CheckCircle className="h-4 w-4" /> Resolve
              </Button>
              <Button variant="danger" size="sm" onClick={() => cancelMut.mutate(ticketId)}>
                <XCircle className="h-4 w-4" /> Cancel
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="mb-4 font-semibold text-text">Ticket Information</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-2"><FileText className="h-4 w-4 text-primary" /></div>
                <div><p className="text-xs text-text-secondary">Project</p><p className="text-sm font-medium text-text">{ticket.project?.name}</p></div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-secondary/10 p-2"><MapPin className="h-4 w-4 text-secondary" /></div>
                <div><p className="text-xs text-text-secondary">Work Zone</p><p className="text-sm font-medium text-text">{ticket.work_zone?.name}</p></div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-accent/10 p-2"><Package className="h-4 w-4 text-accent" /></div>
                <div><p className="text-xs text-text-secondary">Material</p><p className="text-sm font-medium text-text">{ticket.material?.name}</p></div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-danger/10 p-2"><Hash className="h-4 w-4 text-danger" /></div>
                <div><p className="text-xs text-text-secondary">Quantity</p><p className="text-sm font-medium text-text">{ticket.quantity} {ticket.unit}</p></div>
              </div>
            </div>
            {ticket.notes && (
              <div className="mt-4 rounded-lg bg-surface p-3">
                <p className="text-xs text-text-secondary mb-1">Notes</p>
                <p className="text-sm text-text">{ticket.notes}</p>
              </div>
            )}
          </Card>

          <Card>
            <h3 className="mb-4 font-semibold text-text">Audit Log</h3>
            <div className="space-y-3">
              {auditLogs.map((log: { id: number; action: string; actor_name?: string; details: string; timestamp: string }) => (
                <div key={log.id} className="flex items-start gap-3 rounded-lg p-2 hover:bg-surface-dark transition-colors">
                  <div className="mt-0.5 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-text">{log.action}</p>
                      <span className="text-xs text-text-secondary">{formatDate(log.timestamp)}</span>
                    </div>
                    <p className="text-xs text-text-secondary">{log.actor_name || "System"}</p>
                    <p className="mt-0.5 text-xs text-text-secondary/70">{log.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <h3 className="mb-4 font-semibold text-text">Timeline</h3>
            <Timeline events={timelineEvents} />
          </Card>
        </div>
      </div>
    </div>
  );
}
