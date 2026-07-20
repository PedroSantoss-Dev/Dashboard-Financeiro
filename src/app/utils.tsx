import { Asset, Transaction } from './types';

/**
 * Formata um valor numérico para a representação de Moeda Real Brasileira (R$).
 * @param value Valor numérico a ser formatado (Ex: 15.3 -> R$ 15,30)
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

/**
 * Formata um valor numérico para a representação de Porcentagem (%).
 * @param value Valor em porcentagem (Ex: 1.2 -> 1,20%)
 * @param includeSign Indica se deve acrescentar o símbolo de "+" para valores positivos
 */
export function formatPercent(value: number, includeSign: boolean = true): string {
  const formatted = new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value / 100);
  
  if (includeSign && value > 0) {
    return `+${formatted}`;
  }
  return formatted;
}

/**
 * Converte uma data no formato padrão ISO (AAAA-MM-DD) para o padrão brasileiro (DD/MM/AAAA).
 * @param dateString String contendo a data (Ex: '2026-07-19')
 */
export function formatDate(dateString: string): string {
  try {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  } catch {
    return dateString;
  }
}

/**
 * Estrutura de métricas globais calculadas do portfólio.
 */
export interface PortfolioMetrics {
  totalInvested: number;          // Patrimônio total de custo investido (soma dos preços médios * quantidades)
  currentEquity: number;          // Patrimônio total atual a preço de mercado (cotação atual * quantidades)
  totalProfitLoss: number;        // Lucro ou prejuízo nominal total em R$
  profitLossPercent: number;      // Rentabilidade global da carteira em %
  annualDividendProjection: number; // Projeção anual de rendimentos/dividendos totais estimados
  monthlyAverageDividend: number;   // Média mensal projetada de rendimentos
  yieldOnCost: number;            // Retorno em dividendos em relação ao custo de aquisição pago
}

/**
 * Calcula todas as métricas críticas do portfólio de investimentos a partir da lista de posições ativas.
 * @param assets Lista de ativos/posições na carteira do investidor
 */
export function calculatePortfolioMetrics(assets: Asset[]): PortfolioMetrics {
  let totalInvested = 0;
  let currentEquity = 0;
  let annualDividendProjection = 0;

  assets.forEach(asset => {
    const cost = asset.quantity * asset.averagePrice;
    const current = asset.quantity * asset.currentPrice;
    
    // Acumula os totais investidos (Preço Médio) e valores atuais de mercado (Preço de Mercado)
    totalInvested += cost;
    currentEquity += current;
    
    // Projeta os dividendos anualizados: Cotação Atual * Dividend Yield % anualizada do ativo
    const annualYieldFactor = asset.dividendYield / 100;
    annualDividendProjection += current * annualYieldFactor;
  });

  // Calcula rentabilidade nominal e percentual global
  const totalProfitLoss = currentEquity - totalInvested;
  const profitLossPercent = totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0;
  
  // Projeta a média mensal e o Yield on Cost médio das aquisições
  const monthlyAverageDividend = annualDividendProjection / 12;
  const yieldOnCost = totalInvested > 0 ? (annualDividendProjection / totalInvested) * 100 : 0;

  return {
    totalInvested,
    currentEquity,
    totalProfitLoss,
    profitLossPercent,
    annualDividendProjection,
    monthlyAverageDividend,
    yieldOnCost
  };
}
