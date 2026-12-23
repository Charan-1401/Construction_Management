import { cn } from "@/lib/utils";

interface TimelineEvent {
  status: string;
  description: string;
  timestamp: string;
  completed?: boolean;
}

interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export default function Timeline({ events, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      {events.map((event, index) => (
        <div key={index} className="flex gap-4 pb-6 last:pb-0">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "h-3 w-3 rounded-full border-2",
                event.completed
                  ? "border-secondary bg-secondary"
                  : index === events.length - 1
                  ? "border-primary bg-primary"
                  : "border-gray-300 bg-gray-200"
              )}
            />
            {index < events.length - 1 && (
              <div
                className={cn(
                  "mt-1 w-0.5 flex-1",
                  event.completed ? "bg-secondary" : "bg-gray-200"
                )}
              />
            )}
          </div>
          <div className="flex-1 pb-2">
            <p className={cn("text-sm font-medium", event.completed ? "text-text" : "text-text-secondary")}>
              {event.status}
            </p>
            {event.description && (
              <p className="mt-0.5 text-xs text-text-secondary">{event.description}</p>
            )}
            <p className="mt-0.5 text-xs text-text-secondary/70">{event.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
