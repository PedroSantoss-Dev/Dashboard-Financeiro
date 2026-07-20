import { AlertRule, Asset, DividendAlert } from "./app/types";

export const INITIAL_ASSETS: Asset[] = [
  {
    symbol: 'MXRF11',
    name: 'Maxi Renda FII',
    type: 'FII',
    quantity: 1200,
    averagePrice: 10.15,
    currentPrice: 10.22,
    variation: 0.39,
    lastDividend: 0.09,
    dividendYield: 10.56
  },
  {
    symbol: 'HGLG11',
    name: 'CGG Logística FII',
    type: 'FII',
    quantity: 80,
    averagePrice: 161.40,
    currentPrice: 164.50,
    variation: -0.12,
    lastDividend: 1.10,
    dividendYield: 8.02
  },
  {
    symbol: 'XPML11',
    name: 'XP Malls FII',
    type: 'FII',
    quantity: 110,
    averagePrice: 112.50,
    currentPrice: 115.80,
    variation: 0.85,
    lastDividend: 0.92,
    dividendYield: 9.53
  },
  {
    symbol: 'PETR4',
    name: 'Petrobras PN',
    type: 'ACAO',
    quantity: 350,
    averagePrice: 34.20,
    currentPrice: 38.65,
    variation: 2.14,
    lastDividend: 1.05,
    dividendYield: 14.25
  },
  {
    symbol: 'VALE3',
    name: 'Vale SA',
    type: 'ACAO',
    quantity: 150,
    averagePrice: 68.90,
    currentPrice: 62.10,
    variation: -1.45,
    lastDividend: 2.73,
    dividendYield: 8.80
  },
  {
    symbol: 'ITSA4',
    name: 'Itaúsa PN',
    type: 'ACAO',
    quantity: 800,
    averagePrice: 9.10,
    currentPrice: 10.45,
    variation: 0.48,
    lastDividend: 0.12,
    dividendYield: 7.90
  },
  {
    symbol: 'WEGE3',
    name: 'WEG SA',
    type: 'ACAO',
    quantity: 120,
    averagePrice: 38.50,
    currentPrice: 42.15,
    variation: 1.10,
    lastDividend: 0.24,
    dividendYield: 4.10
  }
];
export const INITIAL_DIVIDEND_ALERTS: DividendAlert[] = [
  {
    id: 'a1',
    symbol: 'MXRF11',
    amount: 0.09,
    type: 'RENDIMENTO',
    declarationDate: '2026-06-30',
    paymentDate: '2026-07-15',
    status: 'PREVISTO',
    timestamp: '2026-06-30T18:30:00Z'
  },
  {
    id: 'a2',
    symbol: 'PETR4',
    amount: 1.05,
    type: 'DIVIDENDO',
    declarationDate: '2026-05-15',
    paymentDate: '2026-07-20',
    status: 'PREVISTO',
    timestamp: '2026-05-15T19:00:00Z'
  },
  {
    id: 'a3',
    symbol: 'HGLG11',
    amount: 1.10,
    type: 'RENDIMENTO',
    declarationDate: '2026-06-30',
    paymentDate: '2026-07-14',
    status: 'PAGO',
    timestamp: '2026-06-30T18:35:00Z'
  },
  {
    id: 'a4',
    symbol: 'VALE3',
    amount: 2.73,
    type: 'JSCP',
    declarationDate: '2026-06-18',
    paymentDate: '2026-08-10',
    status: 'PREVISTO',
    timestamp: '2026-06-18T17:45:00Z'
  }
];

export const INITIAL_ALERT_RULES: AlertRule[] = [
  {
    id: 'r1',
    symbol: 'MXRF11',
    metric: 'PRICE',
    condition: 'BELOW',
    value: 10.10,
    active: true
  },
  {
    id: 'r2',
    symbol: 'PETR4',
    metric: 'DIVIDEND',
    condition: 'ABOVE',
    value: 1.00,
    active: true
  },
  {
    id: 'r3',
    symbol: 'VALE3',
    metric: 'PRICE',
    condition: 'BELOW',
    value: 60.00,
    active: false
  }
];
