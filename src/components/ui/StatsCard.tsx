import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  color?: "blue" | "green" | "amber" | "red";
}

const colorMap = {
  blue: "bg-primary/10 text-primary",
  green: "bg-secondary/10 text-secondary",
  amber: "bg-accent/10 text-accent",
  red: "bg-danger/10 text-danger",
};

const iconBgMap = {
  blue: "bg-primary/10",
  green: "bg-secondary/10",
  amber: "bg-accent/10",
  red: "bg-danger/10",
};

export default function StatsCard({ title, value, icon, change, changeType = "neutral", color = "blue" }: StatsCardProps) {
  return (
    <div className="animate-slide-up rounded-xl border border-border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="mt-2 text-3xl font-bold text-text">{value}</p>
          {change && (
            <p className={cn("mt-1 text-xs font-medium", {
              "text-secondary": changeType === "positive",
              "text-danger": changeType === "negative",
              "text-text-secondary": changeType === "neutral",
            })}>
              {changeType === "positive" && "↑ "}
              {changeType === "negative" && "↓ "}
              {change}
            </p>
          )}
        </div>
        <div className={cn("rounded-lg p-3", iconBgMap[color])}>
          <div className={cn("h-6 w-6", colorMap[color])}>{icon}</div>
        </div>
      </div>
    </div>
  );
}
