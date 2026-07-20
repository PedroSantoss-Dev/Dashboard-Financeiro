import {
  Briefcase,
  TrendingUp,
  TrendingDown,
  Coins,
  Bell,
} from "lucide-react";

import SummaryCard from "./summary_card";
import { PortfolioMetrics, formatCurrency, formatPercent } from "../app/utils";

interface SummaryCardsProps {
  metrics: PortfolioMetrics;
  activeAlertsCount: number;
  lastAlertSymbol?: string;
}

export default function SummaryCards({
  metrics,
  activeAlertsCount,
  lastAlertSymbol,
}: SummaryCardsProps) {
  const isPositive = metrics.totalProfitLoss >= 0;

  const cards = [
    {
      id: "equity",
      title: "Patrimônio Total",
      value: formatCurrency(metrics.currentEquity),
      subtitle: `Custo de aquisição: ${formatCurrency(metrics.totalInvested)}`,
      icon: Briefcase,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      id: "performance",
      title: "Resultado Global",
      value: formatCurrency(metrics.totalProfitLoss),
      subtitle: `${isPositive ? "+" : ""}${formatPercent(
        metrics.profitLossPercent,
        false
      )} de rentabilidade`,
      icon: isPositive ? TrendingUp : TrendingDown,
      color: isPositive
        ? "text-emerald-600 bg-emerald-50 border-emerald-100"
        : "text-rose-600 bg-rose-50 border-rose-100",
      valueColor: isPositive ? "text-emerald-600" : "text-rose-600",
    },
    {
      id: "dividends",
      title: "Projeção de Dividendos",
      value: formatCurrency(metrics.monthlyAverageDividend),
      subtitle: `Yield on Cost médio: ${metrics.yieldOnCost.toFixed(2)}% a.a.`,
      icon: Coins,
      color: "text-amber-600 bg-amber-50 border-amber-100",
    },
    {
      id: "alerts",
      title: "Alertas de Dividendos",
      value: `${activeAlertsCount} Ativos`,
      subtitle: lastAlertSymbol
        ? `Último evento: anúncio de ${lastAlertSymbol}`
        : "Aguardando novidades do mercado...",
      icon: Bell,
      color: "text-sky-600 bg-sky-50 border-sky-100",
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <SummaryCard
          key={card.id}
          index={index}
          {...card}
        />
      ))}
    </div>
  );
}