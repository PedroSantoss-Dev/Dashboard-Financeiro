"use client";

import React from 'react';
import { Activity } from 'lucide-react';

/**
 * Componente do Banner Informativo Superior.
 * Explica o funcionamento do simulador e o método de cálculo de preço médio.
 */
export default function WelcomeBanner() {
  return (
    <div className="bg-indigo-50/40 rounded-2xl border border-indigo-100/50 p-4 mb-6 flex items-start gap-3">
      {/* Ícone de atividade em cor Indigo para manter consistência com o tema */}
      <Activity className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
      <div className="font-sans text-xs">
        <h4 className="font-bold text-indigo-900 font-display">Simulação em Tempo Real Ativa</h4>
        <p className="text-indigo-700/80 mt-1 leading-relaxed">
          Este dashboard gerencia e calcula os preços médios de compra de forma idêntica à tributação de ganho de capital da B3 (Receita Federal). Ative o <strong>Simulador em Tempo Real</strong> abaixo para presenciar alertas automáticos de preços e anúncios de dividendos instantâneos baseados nas regras de gatilho que você mesmo definir.
        </p>
      </div>
    </div>
  );
}