import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store/AuthContext";
import { useTheme } from "@/store/ThemeContext";
import { useNotifications } from "@/api/hooks";
import { Bell, Search, Moon, Sun, ChevronDown, User, LogOut, Settings } from "lucide-react";
import { useMemo } from "react";

interface TopNavbarProps {
  sidebarCollapsed: boolean;
}

export default function TopNavbar({ sidebarCollapsed }: TopNavbarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const { data: notificationsPage } = useNotifications();
  const notifications = notificationsPage?.results ?? [];
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = user
    ? `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`.toUpperCase() || "U"
    : "U";

  return (
    <header
      className={cn(
        "fixed right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white px-6 transition-all duration-300",
        sidebarCollapsed ? "left-[68px]" : "left-64"
      )}
    >
      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search tickets, trucks, projects..."
            className="h-10 w-80 rounded-lg border border-border bg-surface pl-10 pr-4 text-sm text-text placeholder:text-text-secondary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-white px-1.5 py-0.5 text-[10px] text-text-secondary">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={toggle}
          className="rounded-lg p-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors"
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg p-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-border bg-white shadow-xl animate-fade-in">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h3 className="font-semibold text-text">Notifications</h3>
                <button
                  onClick={() => { navigate("/notifications"); setShowNotifications(false); }}
                  className="text-xs font-medium text-primary hover:text-primary-dark"
                >
                  View all
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications?.slice(0, 5).map((notif) => (
                  <div
                    key={notif.id}
                    className={cn(
                      "flex gap-3 border-b border-border/50 px-4 py-3 hover:bg-surface-dark transition-colors cursor-pointer",
                      !notif.read && "bg-primary/5"
                    )}
                    onClick={() => setShowNotifications(false)}
                  >
                    <div
                      className={cn(
                        "mt-0.5 h-2 w-2 rounded-full flex-shrink-0",
                        notif.type === "success" && "bg-secondary",
                        notif.type === "info" && "bg-primary",
                        notif.type === "warning" && "bg-accent",
                        notif.type === "error" && "bg-danger"
                      )}
                    />
                    <div>
                      <p className="text-sm font-medium text-text">{notif.title}</p>
                      <p className="text-xs text-text-secondary">{notif.message}</p>
                    </div>
                  </div>
                ))}
                {(!notifications || notifications.length === 0) && (
                  <p className="px-4 py-8 text-center text-sm text-text-secondary">No notifications</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative ml-2" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-surface-dark transition-colors"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
              {initials}
            </div>
            <div className="hidden text-left md:block">
              <p className="text-sm font-medium text-text leading-tight">
                {user?.first_name || "Demo"} {user?.last_name || "User"}
              </p>
              <p className="text-[10px] text-text-secondary capitalize">{user?.role || "admin"}</p>
            </div>
            <ChevronDown className="hidden h-4 w-4 text-text-secondary md:block" />
          </button>

          {showProfile && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-border bg-white shadow-xl animate-fade-in">
              <div className="p-1">
                <button
                  onClick={() => { navigate("/profile"); setShowProfile(false); }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-text hover:bg-surface-dark transition-colors"
                >
                  <User className="h-4 w-4" /> Profile
                </button>
                <button
                  onClick={() => { navigate("/settings"); setShowProfile(false); }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-text hover:bg-surface-dark transition-colors"
                >
                  <Settings className="h-4 w-4" /> Settings
                </button>
                <hr className="my-1 border-border" />
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-danger hover:bg-danger/10 transition-colors"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
