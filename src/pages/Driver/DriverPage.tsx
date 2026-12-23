import { useState } from "react";
import { Card, Badge, Button } from "@/components/ui";
import { Navigation, MapPin, Clock, Play, CheckCircle, Phone, Loader2 } from "lucide-react";
import { useDriverTickets, useDriverStartTrip, useDriverArriveTrip } from "@/api/hooks";

export default function DriverPage() {
  const { data, isLoading } = useDriverTickets();
  const tickets = data?.results ?? [];
  const startMut = useDriverStartTrip();
  const arriveMut = useDriverArriveTrip();
  const [activeTripId, setActiveTripId] = useState<string | null>(null);

  const activeTrip = tickets.find((t) => t.id === activeTripId);

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="sticky top-0 z-10 border-b border-border bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-text">My Trips</h1>
            <p className="text-xs text-text-secondary">{tickets[0]?.truck?.truck_number || "No active truck"}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-full bg-primary/10 p-2 text-primary"><Phone className="h-5 w-5" /></button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">D</div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {activeTrip ? (
          <div className="space-y-4 animate-slide-up">
            <div className="rounded-xl bg-primary p-4 text-white">
              <div className="flex items-center justify-between">
                <div><p className="text-sm text-white/70">Current Trip</p><p className="text-xl font-bold">{activeTrip.ticket_number}</p></div>
                <Badge variant="in_transit" className="!bg-white/20 !text-white !border-white/30">In Transit</Badge>
              </div>
            </div>
            <Card>
              <div className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-text-secondary">Project</span><span className="font-medium text-text">{activeTrip.project?.name}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-secondary">Material</span><span className="font-medium text-text">{activeTrip.material?.name}</span></div>
                <div className="flex justify-between text-sm"><span className="text-text-secondary">Quantity</span><span className="font-medium text-text">{activeTrip.quantity} {activeTrip.unit}</span></div>
              </div>
            </Card>
            {activeTrip.eta && (
              <Card>
                <h3 className="mb-3 font-semibold text-text">ETA</h3>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div><p className="text-2xl font-bold text-text">{new Date(activeTrip.eta).toLocaleTimeString()}</p><p className="text-xs text-text-secondary">Estimated arrival</p></div>
                </div>
              </Card>
            )}
            <Card>
              <h3 className="mb-3 font-semibold text-text">Current Location</h3>
              <div className="h-48 rounded-xl bg-surface-dark flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto h-8 w-8 text-primary" />
                  <p className="mt-2 text-sm text-text-secondary">GPS Active</p>
                  <p className="text-xs text-text-secondary">{activeTrip.gps_latitude?.toFixed(4)}° N, {activeTrip.gps_longitude?.toFixed(4)}° E</p>
                </div>
              </div>
            </Card>
            <Button className="w-full !h-14 !text-lg" variant="secondary" onClick={() => { arriveMut.mutate({ id: activeTrip.id, gps_latitude: activeTrip.gps_latitude, gps_longitude: activeTrip.gps_longitude }); setActiveTripId(null); }}>
              <CheckCircle className="h-6 w-6" /> Arrived
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-text">Today's Trips</h2>
              <span className="text-sm text-text-secondary">{tickets.filter((t) => t.status === "created").length} pending</span>
            </div>
            {tickets.map((trip) => (
              <Card key={trip.id} hover onClick={() => trip.status === "created" && setActiveTripId(trip.id)}>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-xs text-primary font-medium">{trip.ticket_number}</p>
                    <p className="font-semibold text-text">{trip.project?.name}</p>
                    <p className="text-sm text-text-secondary">{trip.material?.name}</p>
                    <p className="text-sm text-text-secondary">{trip.quantity} {trip.unit}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={trip.status === "created" ? "open" : trip.status === "in_transit" ? "in_transit" : "resolved"}>
                      {trip.status === "created" ? "Ready" : trip.status === "in_transit" ? "In Transit" : "Completed"}
                    </Badge>
                    {trip.status === "created" && (
                      <Button size="sm" className="!h-8" onClick={(e) => { e.stopPropagation(); startMut.mutate(trip.id); }}>
                        <Play className="h-3 w-3" /> Start
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
