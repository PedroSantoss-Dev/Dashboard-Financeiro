"use client"
import { useState, useMemo } from "react";
import Header from "./header";
import SummaryCards from "./summary_cards";
import WelcomeBanner from "./Welcome_Banner";
import { AlertRule, Asset, DividendAlert } from "@/app/types";
import { INITIAL_ALERT_RULES, INITIAL_ASSETS, INITIAL_DIVIDEND_ALERTS } from "@/mockData";
import { calculatePortfolioMetrics } from "@/app/utils";


export default function Dashboard_content(){
    const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('monitor_assets');
    return saved ? JSON.parse(saved) : INITIAL_ASSETS;
    });
    const [dividendAlerts, setDividendAlerts] = useState<DividendAlert[]>(INITIAL_DIVIDEND_ALERTS);
    const [alerts, setAlerts] = useState<AlertRule[]>(INITIAL_ALERT_RULES);

    const handleOpenTransaction = () => {
        console.log("Abrir modal");
        // setOpenModal(true)
        // ou qualquer outra lógica
      };
    const metrics = useMemo(() => {
    return calculatePortfolioMetrics(assets);
    }, [assets]);
  
    return(
        <>
        <Header onOpenTransaction={handleOpenTransaction}/>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 ">
            <WelcomeBanner/>
            <SummaryCards 
               metrics={metrics}
               activeAlertsCount={alerts.filter(a => a.active).length}
               lastAlertSymbol={dividendAlerts.length > 0 ? dividendAlerts[0].symbol : undefined} />

        </main>
         
        </>
    )
}