import { Snowflake, Sun, BatteryCharging, HandCoins, BadgePercent, CalendarClock, Wind, Wrench, Network, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Wrench,
  Snowflake,
  Sun,
  BatteryCharging,
  HandCoins,
  BadgePercent,
  CalendarClock,
  Wind,
  Network,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Snowflake;
  return <Icon className={className} />;
}
