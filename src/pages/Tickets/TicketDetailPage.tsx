import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, Badge, Button, Stepper } from "@/components/ui";
import { ArrowLeft, CheckCircle, FileText, Truck as TruckIcon, MapPin, Package, Loader2 } from "lucide-react";
import { useDeliveryTicket, useStartDelivery, useArriveDelivery, useAcceptDelivery, useBillDelivery } from "@/api/hooks";
import { formatDate } from "@/lib/utils";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const truckIcon = new L.DivIcon({
  html: `<div style="background:#2563EB;color:white;border-radius:8px;padding:4px 8px;font-size:12px;white-space:nowrap;font-weight:600;">🚛</div>`,
  className: "",
  iconSize: [40, 28],
  iconAnchor: [20, 14],
});

const statusSteps = ["Created", "In Transit", "Arrived", "Accepted", "Billed"];

export default function TicketDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: ticket, isLoading } = useDeliveryTicket(id || "");
  const startMut = useStartDelivery();
  const arriveMut = useArriveDelivery();
  const acceptMut = useAcceptDelivery();
  const billMut = useBillDelivery();

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (!ticket) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-lg text-text-secondary">Delivery ticket not found</p>
        <Link to="/tickets" className="mt-4 text-sm text-primary hover:text-primary-dark">Back to Deliveries</Link>
      </div>
    );
  }

  const currentStep = statusSteps.findIndex((s) => s.toLowerCase().replace(/ /g, "_") === ticket.status);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/tickets")} className="rounded-lg p-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors">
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
          {ticket.status === "created" && <Button size="sm" onClick={() => startMut.mutate(ticket.id)}><TruckIcon className="h-4 w-4" /> Start Trip</Button>}
          {ticket.status === "in_transit" && <Button variant="secondary" size="sm" onClick={() => arriveMut.mutate(ticket.id)}><MapPin className="h-4 w-4" /> Arrive</Button>}
          {ticket.status === "arrived" && <Button variant="secondary" size="sm" onClick={() => acceptMut.mutate({ id: ticket.id })}><CheckCircle className="h-4 w-4" /> Accept</Button>}
          {ticket.status === "accepted" && <Button size="sm" onClick={() => billMut.mutate(ticket.id)}><FileText className="h-4 w-4" /> Bill</Button>}
        </div>
      </div>

      <Card>
        <h3 className="mb-6 font-semibold text-text">Delivery Status</h3>
        <div className="flex justify-center"><Stepper steps={statusSteps} currentStep={currentStep} /></div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-semibold text-text">Ticket Information</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2"><TruckIcon className="h-4 w-4 text-primary" /></div>
              <div><p className="text-xs text-text-secondary">Truck</p><p className="text-sm font-medium text-text">{ticket.truck?.truck_number}</p></div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-secondary/10 p-2"><FileText className="h-4 w-4 text-secondary" /></div>
              <div><p className="text-xs text-text-secondary">Driver</p><p className="text-sm font-medium text-text">{ticket.driver?.first_name} {ticket.driver?.last_name}</p></div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-accent/10 p-2"><MapPin className="h-4 w-4 text-accent" /></div>
              <div><p className="text-xs text-text-secondary">Vendor</p><p className="text-sm font-medium text-text">{ticket.supplier?.name}</p></div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-danger/10 p-2"><Package className="h-4 w-4 text-danger" /></div>
              <div><p className="text-xs text-text-secondary">Material</p><p className="text-sm font-medium text-text">{ticket.material?.name} — {ticket.quantity} {ticket.unit}</p></div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 font-semibold text-text">GPS Location</h3>
          <div className="h-64 overflow-hidden rounded-xl">
            <MapContainer center={[ticket.gps_latitude || 17.4, ticket.gps_longitude || 78.5]} zoom={13} style={{ height: "100%", width: "100%" }} scrollWheelZoom={false}>
              <TileLayer attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[ticket.gps_latitude || 17.4, ticket.gps_longitude || 78.5]} icon={truckIcon} />
            </MapContainer>
          </div>
          {ticket.eta && <p className="mt-3 text-sm text-text-secondary">ETA: <span className="font-medium text-text">{formatDate(ticket.eta)}</span></p>}
        </Card>
      </div>

      <Card>
        <h3 className="mb-4 font-semibold text-text">QC Notes</h3>
        {ticket.qc_notes ? <p className="text-sm text-text">{ticket.qc_notes}</p> : <p className="text-sm text-text-secondary italic">No QC notes recorded yet.</p>}
      </Card>
    </div>
  );
}
