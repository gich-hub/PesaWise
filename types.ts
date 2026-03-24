export interface InvestmentStrategy {
  id: string;
  name: string;
  category: 'Safe' | 'Moderate' | 'Aggressive' | 'Speculative';
  riskLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  avgReturnRate: number; // Annual percentage
  volatility: number; // For simulation variance
  description: string;
  suitability: string;
  minInvestment: number; // in KES
}

export interface SimulationDataPoint {
  year: number;
  conservative: number;
  expected: number;
  optimistic: number;
}

export interface UserInputs {
  initialAmount: number;
  monthlyContribution: number;
  timeHorizon: number; // Years
}
