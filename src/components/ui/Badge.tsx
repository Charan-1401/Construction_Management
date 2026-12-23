import { cn } from "@/lib/utils";

export type BadgeVariant = "open" | "assigned" | "resolved" | "cancelled" | "active" | "inactive" | "in_transit" | "arrived" | "accepted" | "billed" | "created" | "idle" | "loading" | "maintenance" | "available" | "low" | "out_of_stock" | "info" | "success" | "warning" | "error" | "on_hold";

const variantStyles: Record<BadgeVariant, string> = {
  open: "bg-blue-100 text-blue-700 border-blue-200",
  assigned: "bg-orange-100 text-orange-700 border-orange-200",
  resolved: "bg-emerald-100 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  inactive: "bg-gray-100 text-gray-600 border-gray-200",
  on_hold: "bg-yellow-100 text-yellow-700 border-yellow-200",
  in_transit: "bg-blue-100 text-blue-700 border-blue-200",
  arrived: "bg-amber-100 text-amber-700 border-amber-200",
  accepted: "bg-emerald-100 text-emerald-700 border-emerald-200",
  billed: "bg-purple-100 text-purple-700 border-purple-200",
  created: "bg-gray-100 text-gray-600 border-gray-200",
  idle: "bg-gray-100 text-gray-600 border-gray-200",
  loading: "bg-amber-100 text-amber-700 border-amber-200",
  maintenance: "bg-red-100 text-red-700 border-red-200",
  available: "bg-emerald-100 text-emerald-700 border-emerald-200",
  low: "bg-amber-100 text-amber-700 border-amber-200",
  out_of_stock: "bg-red-100 text-red-700 border-red-200",
  info: "bg-blue-100 text-blue-700 border-blue-200",
  success: "bg-emerald-100 text-emerald-700 border-emerald-200",
  warning: "bg-amber-100 text-amber-700 border-amber-200",
  error: "bg-red-100 text-red-700 border-red-200",
};

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant, children, className }: BadgeProps) {
  const label = variant.replace(/_/g, " ");

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
        variantStyles[variant],
        className
      )}
    >
      {children || label}
    </span>
  );
}
