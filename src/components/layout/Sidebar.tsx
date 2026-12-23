import { useState, useMemo } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store/AuthContext";
import { useNotifications } from "@/api/hooks";
import {
  LayoutDashboard,
  FileText,
  Truck,
  FolderOpen,
  MapPin,
  Package,
  BarChart3,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Map,
  UserCheck,
} from "lucide-react";

function TruckLogo({ size = "md" }: { size?: "sm" | "md" }) {
  const cls = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  return (
    <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
  children?: { label: string; path: string }[];
  roles?: string[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/dashboard", icon: <LayoutDashboard className="h-5 w-5" /> },
  {
    label: "E-Tickets",
    path: "/etickets",
    icon: <FileText className="h-5 w-5" />,
    children: [
      { label: "All Tickets", path: "/etickets" },
      { label: "Create New", path: "/etickets/new" },
    ],
  },
  {
    label: "Deliveries",
    path: "/tickets",
    icon: <Truck className="h-5 w-5" />,
    children: [
      { label: "All Deliveries", path: "/tickets" },
      { label: "Create New", path: "/tickets/new" },
      { label: "Live Tracking", path: "/tracking" },
    ],
  },
  {
    label: "Projects",
    path: "/projects",
    icon: <FolderOpen className="h-5 w-5" />,
    children: [
      { label: "All Projects", path: "/projects" },
      { label: "Work Zones", path: "/workzones" },
    ],
  },
  {
    label: "Fleet",
    path: "/fleets",
    icon: <Map className="h-5 w-5" />,
    children: [
      { label: "Fleets", path: "/fleets" },
      { label: "Trucks", path: "/trucks" },
    ],
  },
  { label: "Materials", path: "/materials", icon: <Package className="h-5 w-5" /> },
  { label: "Organizations", path: "/organizations", icon: <MapPin className="h-5 w-5" />, roles: ["admin", "manager"] },
  { label: "Analytics", path: "/analytics", icon: <BarChart3 className="h-5 w-5" /> },
  { label: "Notifications", path: "/notifications", icon: <Bell className="h-5 w-5" /> },
  { label: "Pending Approvals", path: "/pending-approvals", icon: <UserCheck className="h-5 w-5" />, roles: ["admin", "manager"] },
  { label: "Settings", path: "/settings", icon: <Settings className="h-5 w-5" />, roles: ["admin"] },
  { label: "Profile", path: "/profile", icon: <User className="h-5 w-5" /> },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { data: notificationsPage } = useNotifications();
  const notifications = notificationsPage?.results ?? [];
  const [expandedItems, setExpandedItems] = useState<string[]>(["E-Tickets", "Deliveries", "Projects", "Fleet"]);

  const unreadCount = notifications.length;

  const visibleItems = useMemo(
    () => navItems.filter((item) => !item.roles || item.roles.includes(user?.role || "")),
    [user?.role]
  );

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-white transition-all duration-300",
        collapsed ? "w-[68px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!collapsed ? (
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <TruckLogo />
            </div>
            <span className="text-sm font-bold text-text">HMTS</span>
          </div>
        ) : (
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <TruckLogo size="sm" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + "/");
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedItems.includes(item.label);
            const badgeCount = item.label === "Notifications" ? unreadCount : item.badge;

            return (
              <li key={item.path}>
                {hasChildren ? (
                  <>
                    <button
                      onClick={() => toggleExpand(item.label)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-text-secondary hover:bg-surface-dark hover:text-text",
                        collapsed && "justify-center"
                      )}
                    >
                      {item.icon}
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {badgeCount != null && badgeCount > 0 && (
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1.5 text-[10px] font-bold text-white">
                              {badgeCount}
                            </span>
                          )}
                          <ChevronRight className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-90")} />
                        </>
                      )}
                    </button>
                    {!collapsed && isExpanded && item.children && (
                      <ul className="ml-4 mt-1 space-y-0.5 border-l border-border pl-3">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <NavLink
                              to={child.path}
                              className={({ isActive: childActive }) =>
                                cn(
                                  "block rounded-md px-3 py-1.5 text-sm transition-colors",
                                  childActive ? "bg-primary/10 font-medium text-primary" : "text-text-secondary hover:bg-surface-dark hover:text-text"
                                )
                              }
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive: linkActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        linkActive ? "bg-primary/10 text-primary" : "text-text-secondary hover:bg-surface-dark hover:text-text",
                        collapsed && "justify-center"
                      )
                    }
                  >
                    {item.icon}
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {badgeCount != null && badgeCount > 0 && (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1.5 text-[10px] font-bold text-white">
                            {badgeCount}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout & Collapse */}
      <div className="border-t border-border p-3 space-y-1">
        <button
          onClick={handleLogout}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-danger/10 hover:text-danger transition-colors",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-center rounded-lg px-3 py-2 text-text-secondary hover:bg-surface-dark hover:text-text transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
