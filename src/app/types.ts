/**
 * Tipos de ativos suportados no dashboard:
 * - 'ACAO': Ações negociadas na B3 (Ex: PETR4, VALE3)
 * - 'FII': Fundos de Investimento Imobiliário (Ex: MXRF11, HGLG11)
 */
export type AssetType = 'ACAO' | 'FII';

/**
 * Interface que representa a posição consolidada de um Ativo na carteira do investidor.
 */
export interface Asset {
  symbol: string;        // Código de negociação do ativo na B3 (Ex: 'MXRF11')
  name: string;          // Nome corporativo ou do fundo (Ex: 'Maxi Renda FII')
  type: AssetType;       // Classe de ativo: Ações ou FII
  quantity: number;      // Quantidade total acumulada de cotas/ações sob custódia
  averagePrice: number;  // Preço médio de compra calculado segundo as normas da Receita Federal
  currentPrice: number;  // Cotação do ativo a preço de mercado (flutua no simulador)
  variation: number;     // Variação diária do preço em porcentagem (Ex: 1.20 significa +1.20%)
  lastDividend: number;  // Último valor unitário pago a título de proventos (Ex: R$ 0.10)
  dividendYield: number; // Taxa de rendimento anualizada estimada em porcentagem (Ex: 11.5%)
}

/**
 * Interface que representa uma transação de compra ou venda realizada pelo usuário.
 */
export interface Transaction {
  id: string;                  // Identificador exclusivo gerado para a transação
  symbol: string;              // Código do ativo transacionado (Ex: 'PETR4')
  type: 'COMPRA' | 'VENDA';    // Sentido da transação: Compra de novas cotas ou venda
  quantity: number;            // Quantidade de cotas negociadas
  price: number;               // Preço unitário pago ou recebido
  date: string;                // Data em que a operação foi registrada (AAAA-MM-DD)
}

/**
 * Interface que representa uma notificação de proventos recebida do feed de notícias do mercado.
 */
export interface DividendAlert {
  id: string;                            // Identificador do alerta
  symbol: string;                        // Ativo que anunciou proventos (Ex: 'VALE3')
  amount: number;                        // Valor pago por cada cota/ação (Ex: 0.45 por ação)
  type: 'RENDIMENTO' | 'DIVIDENDO' | 'JSCP'; // Tipo de provento distribuído aos cotistas/acionistas
  declarationDate: string;               // "Data com" (data limite para ter o direito de receber)
  paymentDate: string;                   // Data estipulada para o pagamento cair na conta do investidor
  status: 'PREVISTO' | 'PAGO';           // Status de compensação do dividendo
  timestamp: string;                     // Horário ISO em que o alerta foi detectado e inserido no feed
}

/**
 * Interface para regras personalizadas de gatilhos criadas pelo investidor para ser notificado.
 */
export interface AlertRule {
  id: string;                      // Identificador exclusivo da regra de gatilho
  symbol: string;                  // Código do ativo a ser monitorado
  metric: 'PRICE' | 'DIVIDEND';    // Métrica a vigiar: Cotação de mercado ou valor de dividendo anunciado
  condition: 'ABOVE' | 'BELOW';    // Condição do disparo: Se o valor ficar Acima ou Abaixo do limite
  value: number;                   // Valor limite estipulado em R$ (Ex: disparar se cotação < R$ 10,00)
  active: boolean;                 // Estado atual da regra (Ativa ou Inativa após o disparo)
}

/**
 * Interface que modela o histórico de rentabilidade do portfólio consolidado mês a mês.
 */
export interface HistoricalDataPoint {
  date: string;          // Data ou período histórico correspondente
  equity: number;        // Valor total do patrimônio naquele momento em R$
  rentabilidade: number; // Porcentagem cumulativa de retorno real da carteira
  ibovespa: number;      // Retorno cumulativo do índice Ibovespa no mesmo período para comparação
}

/**
 * Interface para representar a evolução mensal dos rendimentos recebidos, segmentado por tipo de ativo.
 */
export interface MonthlyDividendDataPoint {
  month: string;  // Mês de referência (Ex: 'Jan 26', 'Fev 26')
  acoes: number;  // Total de dividendos auferidos de Ações no respectivo mês
  fiis: number;   // Total de rendimentos auferidos de FIIs no respectivo mês
  total: number;  // Soma total de proventos arrecadados no período
}

/**
 * Interface de toasts de notificação do sistema que deslizam na tela do usuário.
 */
export interface ToastMessage {
  id: string;                                                    // Identificador único do toast
  title: string;                                                 // Título principal do aviso
  description: string;                                           // Mensagem de corpo detalhada do aviso
  type: 'DIVIDEND_ANNOUNCEMENT' | 'ALERT_BREACH' | 'INFO';       // Classificação do aviso (Provento, Gatilho atingido, ou Informação Geral)
}
