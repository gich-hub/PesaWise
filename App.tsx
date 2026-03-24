import React, { useState, useEffect } from 'react';
import { INVESTMENT_STRATEGIES, RISK_COLORS } from './constants';
import { InvestmentStrategy, UserInputs } from './types';
import ProjectionChart from './components/ProjectionChart';
import { getInvestmentAdvice } from './services/geminiService';
import { 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  Clock, 
  Info, 
  BrainCircuit, 
  BarChart3, 
  Wallet,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export default function App() {
  const [inputs, setInputs] = useState<UserInputs>({
    initialAmount: 100000,
    monthlyContribution: 10000,
    timeHorizon: 5,
  });

  const [selectedStrategy, setSelectedStrategy] = useState<InvestmentStrategy>(INVESTMENT_STRATEGIES[0]);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  // Auto-update insight when strategy changes, but debounce/wait for user action in a real app
  // Here we use a button to trigger it to save API calls
  const handleGenerateInsight = async () => {
    setLoadingAi(true);
    const insight = await getInvestmentAdvice(inputs, selectedStrategy);
    setAiInsight(insight);
    setLoadingAi(false);
  };

  const handleInputChange = (field: keyof UserInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-kenya-text bg-kenya-bg">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-kenya-green rounded-lg flex items-center justify-center text-white">
              <TrendingUp size={20} />
            </div>
            <span className="text-xl font-display font-bold text-kenya-green">PesaWise</span>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-kenya-green transition-colors">Dashboard</a>
            <a href="#" className="hover:text-kenya-green transition-colors">Strategies</a>
            <a href="#" className="hover:text-kenya-green transition-colors">Learn</a>
          </nav>
          <div className="flex items-center space-x-4">
            <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded text-gray-500">Beta</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-kenya-green text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           {/* Abstract Pattern */}
           <svg width="100%" height="100%">
             <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
               <circle cx="20" cy="20" r="2" fill="currentColor" />
             </pattern>
             <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
           </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Grow Your Wealth the <span className="text-kenya-amber">Kenyan Way</span>
          </h1>
          <p className="text-green-100 max-w-2xl text-lg">
            Compare Money Market Funds, Bonds, Stocks, and Crypto. 
            See how your money grows with data-driven projections.
          </p>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full gap-8 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Column: Controls & Strategies (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Input Panel */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-display font-semibold mb-4 flex items-center text-kenya-green">
              <Wallet className="mr-2" size={20} />
              Investment Plan
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Initial Investment (KES)
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-gray-500 sm:text-sm">Sh</span>
                  </div>
                  <input
                    type="number"
                    value={inputs.initialAmount}
                    onChange={(e) => handleInputChange('initialAmount', Number(e.target.value))}
                    className="block w-full rounded-md border-gray-300 pl-8 focus:border-kenya-green focus:ring-kenya-green sm:text-sm py-2 border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Monthly Contribution (KES)
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-gray-500 sm:text-sm">Sh</span>
                  </div>
                  <input
                    type="number"
                    value={inputs.monthlyContribution}
                    onChange={(e) => handleInputChange('monthlyContribution', Number(e.target.value))}
                    className="block w-full rounded-md border-gray-300 pl-8 focus:border-kenya-green focus:ring-kenya-green sm:text-sm py-2 border"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration: <span className="text-kenya-blue font-bold">{inputs.timeHorizon} Years</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={inputs.timeHorizon}
                  onChange={(e) => handleInputChange('timeHorizon', Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kenya-green"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1 Yr</span>
                  <span>10 Yrs</span>
                  <span>20 Yrs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Strategy Selector */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider ml-1">
              Select Strategy to Compare
            </h3>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
              {INVESTMENT_STRATEGIES.map((strategy) => (
                <div
                  key={strategy.id}
                  onClick={() => {
                    setSelectedStrategy(strategy);
                    setAiInsight(""); // Clear old insight
                  }}
                  className={`
                    cursor-pointer rounded-xl p-4 border transition-all duration-200 relative overflow-hidden group
                    ${selectedStrategy.id === strategy.id 
                      ? 'border-kenya-green bg-green-50 shadow-md ring-1 ring-kenya-green' 
                      : 'border-gray-100 bg-white hover:border-kenya-amber hover:shadow-sm'}
                  `}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className={`font-semibold ${selectedStrategy.id === strategy.id ? 'text-kenya-green' : 'text-gray-800'}`}>
                      {strategy.name}
                    </h4>
                    {selectedStrategy.id === strategy.id && (
                      <CheckCircle2 className="text-kenya-green" size={18} />
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs mb-3">
                    <span className={`px-2 py-0.5 rounded-full border ${RISK_COLORS[strategy.riskLevel]}`}>
                      {strategy.riskLevel} Risk
                    </span>
                    <span className="text-gray-500 font-medium">
                      Avg {(strategy.avgReturnRate * 100).toFixed(1)}% p.a.
                    </span>
                  </div>

                  <p className="text-xs text-gray-600 line-clamp-2">
                    {strategy.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visualization & AI (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Chart Section */}
          <ProjectionChart strategy={selectedStrategy} inputs={inputs} />

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center text-gray-500 mb-1">
                <DollarSign size={16} className="mr-1" />
                <span className="text-xs font-medium uppercase">Total Invested</span>
              </div>
              <p className="text-xl font-bold text-gray-800">
                KES {(inputs.initialAmount + (inputs.monthlyContribution * 12 * inputs.timeHorizon)).toLocaleString()}
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center text-kenya-green mb-1">
                <BarChart3 size={16} className="mr-1" />
                <span className="text-xs font-medium uppercase">Est. Returns</span>
              </div>
              <p className="text-xl font-bold text-kenya-green">
                KES {(
                  // Very rough calc for display, the chart does the heavy lifting
                  // Using simplistic FV formula for visual consistency with chart
                  ((inputs.initialAmount + (inputs.monthlyContribution * 12 * inputs.timeHorizon)) * (1 + selectedStrategy.avgReturnRate * 0.5)).toFixed(0) 
                  // Note: This is a simplified "profit" placeholder for the UI
                ).toLocaleString()}
                <span className="text-xs font-normal text-gray-400 ml-1">(Approx)</span>
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center text-kenya-blue mb-1">
                <ShieldCheck size={16} className="mr-1" />
                <span className="text-xs font-medium uppercase">Suitability</span>
              </div>
              <p className="text-sm font-medium text-gray-700 leading-tight">
                {selectedStrategy.category}
              </p>
            </div>
          </div>

          {/* AI Advisor Section */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="bg-white p-1.5 rounded-lg shadow-sm">
                  <BrainCircuit className="text-kenya-blue" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-gray-800">PesaWise AI Insight</h3>
                  <p className="text-xs text-gray-500">Powered by Gemini</p>
                </div>
              </div>
              
              <button
                onClick={handleGenerateInsight}
                disabled={loadingAi}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm
                  ${loadingAi 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-kenya-blue hover:bg-blue-700 text-white'}
                `}
              >
                {loadingAi ? 'Analyzing...' : 'Analyze Strategy'}
              </button>
            </div>

            {aiInsight ? (
              <div className="bg-white rounded-lg p-4 shadow-sm text-sm text-gray-700 leading-relaxed whitespace-pre-line border border-blue-100">
                {aiInsight}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400 text-sm bg-white/50 rounded-lg border border-dashed border-gray-200">
                <Info className="mx-auto mb-2 opacity-50" size={24} />
                <p>Click "Analyze Strategy" to get a personalized breakdown tailored to the Kenyan market.</p>
              </div>
            )}
            
            <div className="mt-4 flex items-start space-x-2 text-xs text-gray-500">
              <AlertTriangle size={14} className="mt-0.5 text-kenya-amber flex-shrink-0" />
              <p>
                This is for educational purposes only. Past performance of {selectedStrategy.name} does not guarantee future results. 
                Always consult a certified financial advisor before making decisions.
              </p>
            </div>
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} PesaWise. Made for Kenyan Investors.
          </p>
        </div>
      </footer>
    </div>
  );
}
