import { useState } from "react";
import { Card, Badge } from "@/components/ui";
import { useTrucks } from "@/api/hooks";
import { formatDate, cn } from "@/lib/utils";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { User, Gauge, Clock, MapPin, Loader2 } from "lucide-react";
import type { Truck } from "@/types";

const truckIcon = new L.DivIcon({
  html: `<div style="background:#2563EB;color:white;border-radius:8px;padding:4px 8px;font-size:14px;white-space:nowrap;font-weight:600;box-shadow:0 2px 8px rgba(37,99,235,0.4);">🚛</div>`,
  className: "",
  iconSize: [40, 28],
  iconAnchor: [20, 14],
});

const idleIcon = new L.DivIcon({
  html: `<div style="background:#64748B;color:white;border-radius:8px;padding:4px 8px;font-size:14px;white-space:nowrap;font-weight:600;box-shadow:0 2px 8px rgba(100,116,139,0.4);">🚛</div>`,
  className: "",
  iconSize: [40, 28],
  iconAnchor: [20, 14],
});

const loadingIcon = new L.DivIcon({
  html: `<div style="background:#F59E0B;color:white;border-radius:8px;padding:4px 8px;font-size:14px;white-space:nowrap;font-weight:600;box-shadow:0 2px 8px rgba(245,158,11,0.4);">🚛</div>`,
  className: "",
  iconSize: [40, 28],
  iconAnchor: [20, 14],
});

export default function TrackingPage() {
  const { data, isLoading } = useTrucks();
  const trucks = data?.results ?? [];
  const [selectedTruck, setSelectedTruck] = useState<Truck | null>(trucks[0] || null);
  const activeTrucks = trucks.filter((t) => t.current_latitude);

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text">Live Truck Tracking</h1>
        <p className="text-sm text-text-secondary">Real-time fleet monitoring</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="!p-0 overflow-hidden">
            <div className="h-[600px]">
              <MapContainer center={[17.4, 78.5]} zoom={11} style={{ height: "100%", width: "100%" }} scrollWheelZoom={true}>
                <TileLayer attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {activeTrucks.map((truck) => (
                  <Marker
                    key={truck.id}
                    position={[truck.current_latitude!, truck.current_longitude!]}
                    icon={truck.status === "loading" ? loadingIcon : truck.status === "idle" ? idleIcon : truckIcon}
                    eventHandlers={{ click: () => setSelectedTruck(truck) }}
                  >
                    <Popup>
                      <div className="text-sm">
                        <p className="font-semibold">{truck.truck_number}</p>
                        <p className="text-gray-500">{truck.driver?.first_name} {truck.driver?.last_name}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="mb-4 font-semibold text-text">Selected Truck</h3>
            {selectedTruck && (
              <div className="space-y-3">
                <div className="rounded-xl bg-primary/5 p-4">
                  <p className="text-lg font-bold text-primary">{selectedTruck.truck_number}</p>
                  <Badge variant={selectedTruck.status as any} className="mt-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm"><User className="h-4 w-4 text-text-secondary" /><span className="text-text-secondary">Driver</span><span className="ml-auto font-medium text-text">{selectedTruck.driver?.first_name} {selectedTruck.driver?.last_name || "—"}</span></div>
                  <div className="flex items-center gap-3 text-sm"><Gauge className="h-4 w-4 text-text-secondary" /><span className="text-text-secondary">Speed</span><span className="ml-auto font-medium text-text">{selectedTruck.speed ? `${selectedTruck.speed} km/h` : "—"}</span></div>
                  <div className="flex items-center gap-3 text-sm"><MapPin className="h-4 w-4 text-text-secondary" /><span className="text-text-secondary">Latitude</span><span className="ml-auto font-medium text-text">{selectedTruck.current_latitude?.toFixed(4) || "—"}</span></div>
                  <div className="flex items-center gap-3 text-sm"><MapPin className="h-4 w-4 text-text-secondary" /><span className="text-text-secondary">Longitude</span><span className="ml-auto font-medium text-text">{selectedTruck.current_longitude?.toFixed(4) || "—"}</span></div>
                  <div className="flex items-center gap-3 text-sm"><Clock className="h-4 w-4 text-text-secondary" /><span className="text-text-secondary">Last Updated</span><span className="ml-auto font-medium text-text">{formatDate(selectedTruck.last_updated)}</span></div>
                </div>
              </div>
            )}
          </Card>

          <Card>
            <h3 className="mb-3 font-semibold text-text">All Trucks ({trucks.length})</h3>
            <div className="max-h-64 space-y-2 overflow-y-auto">
              {trucks.map((truck) => (
                <button
                  key={truck.id}
                  onClick={() => setSelectedTruck(truck)}
                  className={cn("flex w-full items-center justify-between rounded-lg p-3 text-left text-sm transition-colors", selectedTruck?.id === truck.id ? "bg-primary/10 ring-1 ring-primary/20" : "hover:bg-surface-dark")}
                >
                  <div>
                    <p className="font-medium text-text">{truck.truck_number}</p>
                    <p className="text-xs text-text-secondary">{truck.driver ? `${truck.driver.first_name} ${truck.driver.last_name}` : "No driver"}</p>
                  </div>
                  <Badge variant={truck.status as any} />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
