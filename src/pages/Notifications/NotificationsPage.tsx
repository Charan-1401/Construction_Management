import { Card, Badge, Button } from "@/components/ui";
import { useNotifications, useMarkNotificationRead, useMarkAllNotificationsRead } from "@/api/hooks";
import { Bell, CheckCheck, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NotificationsPage() {
  const { data, isLoading } = useNotifications();
  const notifications = data?.results ?? [];
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();
  const unreadCount = notifications.filter((n) => !n.read).length;

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Notifications</h1>
          <p className="text-sm text-text-secondary">{unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={() => markAllRead.mutate()}>
            <CheckCheck className="h-4 w-4" /> Mark all as read
          </Button>
        )}
      </div>
      <div className="space-y-2">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            className={cn("!p-4 transition-colors hover:shadow-md cursor-pointer", !notif.read && "border-l-4 border-l-primary bg-primary/[0.02]")}
            onClick={() => !notif.read && markRead.mutate(notif.id)}
          >
            <div className="flex items-start gap-4">
              <div className={cn("mt-0.5 rounded-full p-2", notif.type === "success" && "bg-secondary/10", notif.type === "info" && "bg-primary/10", notif.type === "warning" && "bg-accent/10", notif.type === "error" && "bg-danger/10")}>
                <Bell className={cn("h-4 w-4", notif.type === "success" && "text-secondary", notif.type === "info" && "text-primary", notif.type === "warning" && "text-accent", notif.type === "error" && "text-danger")} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className={cn("text-sm font-semibold", notif.read ? "text-text-secondary" : "text-text")}>{notif.title}</p>
                  {!notif.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                </div>
                <p className="mt-0.5 text-sm text-text-secondary">{notif.message}</p>
                <p className="mt-1 text-xs text-text-secondary/60">{new Date(notif.created_at).toLocaleString()}</p>
              </div>
              <Badge variant={notif.type as any} className="flex-shrink-0" />
            </div>
          </Card>
        ))}
        {notifications.length === 0 && <p className="py-12 text-center text-sm text-text-secondary">No notifications</p>}
      </div>
    </div>
  );
}
