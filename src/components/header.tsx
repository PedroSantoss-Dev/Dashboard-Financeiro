"use client"
import { BarChart3, Globe } from "lucide-react";

interface HeaderProps {
  onOpenTransaction: () => void;
}

export default function Header({ onOpenTransaction }: HeaderProps) {
  const currentDate = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date());

  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-40 border-b border-slate-100 bg-white"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand />

        <div className="flex items-center gap-4 text-xs">
          <MarketStatus date={currentDate} />

          <button
            id="header-btn-add-tx"
            onClick={onOpenTransaction}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 font-bold text-white shadow-md shadow-indigo-100 transition-colors hover:bg-indigo-700"
          >
            Registrar Operação
          </button>
        </div>
      </div>
    </header>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-md shadow-indigo-200">
        <BarChart3 className="h-5 w-5" />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <h1 className="font-display text-base font-extrabold leading-none tracking-tight text-slate-800">
            Monitor de Investimentos
          </h1>

          <OnlineIndicator />
        </div>

        <p className="mt-0.5 font-sans text-[10px] font-medium text-slate-400">
          Dashboard de Ações &amp; FIIs Brasileiros
        </p>
      </div>
    </div>
  );
}

function OnlineIndicator() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
    </span>
  );
}

interface MarketStatusProps {
  date: string;
}

function MarketStatus({ date }: MarketStatusProps) {
  return (
    <div className="hidden flex-col items-end sm:flex">
      <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
        <Globe className="h-3.5 w-3.5 text-slate-400" />
        <span>B3 • PREGÃO ONLINE</span>
      </div>

      <span className="mt-0.5 font-mono text-[10px] text-slate-400">
        {date}
      </span>
    </div>
  );
}