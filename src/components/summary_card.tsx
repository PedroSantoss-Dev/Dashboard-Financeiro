import { LucideIcon } from "lucide-react";
import AnimatedCard from "./animated-card";

interface SummaryCardProps {
  index: number;
  id: string;
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  valueColor?: string;
}

export default function SummaryCard({
  index,
  id,
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  valueColor,
}: SummaryCardProps) {
  return (
    <AnimatedCard index={index} id={id}>
      <div className="space-y-2">
        <span className="font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>

        <div
          className={`font-mono text-2xl font-bold tracking-tight ${
            valueColor ?? "text-slate-800"
          }`}
        >
          {value}
        </div>

        <p className="text-xs text-slate-500">
          {subtitle}
        </p>
      </div>

      <div className={`rounded-xl border p-3 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
    </AnimatedCard>
  );
}