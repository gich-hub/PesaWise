import { InvestmentStrategy } from './types';

export const INVESTMENT_STRATEGIES: InvestmentStrategy[] = [
  {
    id: 'mmf',
    name: 'Money Market Funds (MMF)',
    category: 'Safe',
    riskLevel: 'Low',
    avgReturnRate: 0.11, // 11% average in Kenya
    volatility: 0.01,
    description: 'Low-risk unit trusts that invest in cash equivalents like T-bills and commercial paper. Highly liquid.',
    suitability: 'Emergency funds, short-term savings goals.',
    minInvestment: 500,
  },
  {
    id: 'bonds',
    name: 'Infrastructure Bonds',
    category: 'Safe',
    riskLevel: 'Low',
    avgReturnRate: 0.14, // ~14-16% usually tax-free
    volatility: 0.02,
    description: 'Government-issued debt securities used to fund infrastructure projects. Often tax-free in Kenya.',
    suitability: 'Passive income, capital preservation, long-term safe growth.',
    minInvestment: 50000,
  },
  {
    id: 'nse',
    name: 'NSE Blue Chip Stocks',
    category: 'Aggressive',
    riskLevel: 'High',
    avgReturnRate: 0.08, // Historically mixed performance, dividend yields can be ~8-10%
    volatility: 0.15,
    description: 'Equities listed on the Nairobi Securities Exchange (Safaricom, EQTY, KCB).',
    suitability: 'Long-term growth, dividend seekers willing to tolerate market swings.',
    minInvestment: 1000,
  },
  {
    id: 'us_stocks',
    name: 'US S&P 500 (Offshore)',
    category: 'Aggressive',
    riskLevel: 'Medium',
    avgReturnRate: 0.10, // ~10% USD historical, plus KES depreciation benefit
    volatility: 0.12,
    description: 'Exposure to top 500 US companies. Benefits from USD appreciation against KES.',
    suitability: 'Diversification, hedging against KES depreciation.',
    minInvestment: 2500, // Usually via apps like Hisa/Ndovu
  },
  {
    id: 'bitcoin',
    name: 'Bitcoin (Crypto)',
    category: 'Speculative',
    riskLevel: 'Very High',
    avgReturnRate: 0.40, // Highly speculative historical avg
    volatility: 0.60,
    description: 'Decentralized digital currency. Extremely volatile but high potential upside.',
    suitability: 'Speculative capital only. High risk tolerance required.',
    minInvestment: 100,
  },
];

export const RISK_COLORS = {
  Low: 'bg-green-100 text-green-800 border-green-200',
  Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  High: 'bg-orange-100 text-orange-800 border-orange-200',
  'Very High': 'bg-red-100 text-red-800 border-red-200',
};
