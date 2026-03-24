import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { InvestmentStrategy, UserInputs, SimulationDataPoint } from '../types';

interface ProjectionChartProps {
  strategy: InvestmentStrategy;
  inputs: UserInputs;
}

const ProjectionChart: React.FC<ProjectionChartProps> = ({ strategy, inputs }) => {
  
  const data = useMemo(() => {
    const points: SimulationDataPoint[] = [];
    let currentBalance = inputs.initialAmount;
    let conservativeBalance = inputs.initialAmount;
    let optimisticBalance = inputs.initialAmount;

    for (let year = 0; year <= inputs.timeHorizon; year++) {
      points.push({
        year,
        conservative: Math.round(conservativeBalance),
        expected: Math.round(currentBalance),
        optimistic: Math.round(optimisticBalance),
      });

      // Simple annual compounding for demonstration
      // In a real app, monthly compounding would be more accurate
      const annualContribution = inputs.monthlyContribution * 12;
      
      // Expected
      currentBalance = (currentBalance + annualContribution) * (1 + strategy.avgReturnRate);
      
      // Conservative (Lower return, higher impact of volatility downside)
      const consRate = strategy.avgReturnRate - (strategy.volatility);
      conservativeBalance = (conservativeBalance + annualContribution) * (1 + (consRate > 0 ? consRate : 0));

      // Optimistic (Higher return)
      const optRate = strategy.avgReturnRate + (strategy.volatility);
      optimisticBalance = (optimisticBalance + annualContribution) * (1 + optRate);
    }
    return points;
  }, [strategy, inputs]);

  const formatCurrency = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
    return value.toString();
  };

  return (
    <div className="h-[400px] w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-display font-semibold text-kenya-green mb-4">
        Projected Growth: {strategy.name}
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1B5E20" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#1B5E20" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorOptimistic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FFB300" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#FFB300" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="year" 
            tick={{ fill: '#6B7280', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            label={{ value: 'Years', position: 'insideBottomRight', offset: -10, fill: '#9CA3AF' }}
          />
          <YAxis 
            tickFormatter={formatCurrency}
            tick={{ fill: '#6B7280', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            formatter={(value: number) => [`KES ${value.toLocaleString()}`, '']}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
          />
          <Legend iconType="circle" />
          <Area 
            type="monotone" 
            dataKey="optimistic" 
            name="Optimistic"
            stroke="#FFB300" 
            fillOpacity={1} 
            fill="url(#colorOptimistic)" 
          />
          <Area 
            type="monotone" 
            dataKey="expected" 
            name="Expected"
            stroke="#1B5E20" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorExpected)" 
          />
          <Area 
            type="monotone" 
            dataKey="conservative" 
            name="Conservative"
            stroke="#0277BD" 
            strokeDasharray="5 5"
            fill="none" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProjectionChart;
