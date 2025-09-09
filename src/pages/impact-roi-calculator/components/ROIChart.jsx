import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const ROIChart = ({ results }) => {
  if (!results) return null;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(value);
  };

  const roiData = [
    { year: 'Year 1', investment: -results?.implementationCost, savings: results?.annualSavings * 0.7, netROI: (results?.annualSavings * 0.7) - results?.implementationCost },
    { year: 'Year 2', investment: -results?.implementationCost * 0.2, savings: results?.annualSavings * 0.9, netROI: (results?.annualSavings * 1.6) - (results?.implementationCost * 1.2) },
    { year: 'Year 3', investment: -results?.implementationCost * 0.1, savings: results?.annualSavings, netROI: (results?.annualSavings * 2.6) - (results?.implementationCost * 1.3) },
    { year: 'Year 4', investment: -results?.implementationCost * 0.05, savings: results?.annualSavings * 1.1, netROI: (results?.annualSavings * 3.7) - (results?.implementationCost * 1.35) },
    { year: 'Year 5', investment: -results?.implementationCost * 0.05, savings: results?.annualSavings * 1.2, netROI: (results?.annualSavings * 4.9) - (results?.implementationCost * 1.4) }
  ];

  const comparisonData = [
    { category: 'Current State', cost: results?.currentAnnualCost, incidents: results?.currentIncidents, efficiency: 65 },
    { category: 'With RockGuard AI', cost: results?.currentAnnualCost - results?.annualSavings, incidents: Math.round(results?.currentIncidents * (1 - results?.accidentReduction/100)), efficiency: 92 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-4 border border-border rounded-lg geological-shadow">
          <p className="font-medium text-primary mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {formatCurrency(entry?.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl geological-shadow-lg p-6 lg:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
          <Icon name="TrendingUp" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-primary">ROI Projection Analysis</h2>
          <p className="text-sm text-text-secondary">5-year financial impact visualization</p>
        </div>
      </div>
      <div className="space-y-8">
        {/* ROI Timeline Chart */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Cumulative ROI Over Time</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roiData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="year" 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6B7280"
                  fontSize={12}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="investment" 
                  stroke="#EF4444" 
                  strokeWidth={3}
                  name="Investment"
                  dot={{ fill: '#EF4444', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="savings" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  name="Savings"
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="netROI" 
                  stroke="#4A90E2" 
                  strokeWidth={3}
                  name="Net ROI"
                  dot={{ fill: '#4A90E2', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Before vs After Comparison */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Current vs Projected Performance</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="category" 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6B7280"
                  fontSize={12}
                  tickFormatter={formatCurrency}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar 
                  dataKey="cost" 
                  fill="#F77F00" 
                  name="Annual Cost"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-gradient-to-br from-success/10 to-success/5 rounded-lg border border-success/20">
            <div className="flex items-center space-x-3 mb-3">
              <Icon name="DollarSign" size={20} className="text-success" />
              <span className="font-semibold text-primary">Break-Even Point</span>
            </div>
            <p className="text-2xl font-bold text-success mb-1">{results?.breakEvenMonths} months</p>
            <p className="text-sm text-text-secondary">Faster than industry average of 18-24 months</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-accent/20">
            <div className="flex items-center space-x-3 mb-3">
              <Icon name="Percent" size={20} className="text-accent" />
              <span className="font-semibold text-primary">5-Year ROI</span>
            </div>
            <p className="text-2xl font-bold text-accent mb-1">{results?.roi5Year?.toFixed(0)}%</p>
            <p className="text-sm text-text-secondary">Exceptional return on investment</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center space-x-3 mb-3">
              <Icon name="Shield" size={20} className="text-primary" />
              <span className="font-semibold text-primary">Risk Reduction</span>
            </div>
            <p className="text-2xl font-bold text-primary mb-1">{results?.accidentReduction?.toFixed(0)}%</p>
            <p className="text-sm text-text-secondary">Significant safety improvement</p>
          </div>
        </div>

        {/* Sensitivity Analysis Note */}
        <div className="bg-muted rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Icon name="AlertCircle" size={20} className="text-accent mt-0.5" />
            <div>
              <h4 className="font-semibold text-primary mb-2">Sensitivity Analysis</h4>
              <p className="text-sm text-text-secondary mb-3">
                These projections are based on conservative estimates. Actual results may vary based on:
              </p>
              <ul className="text-sm text-text-secondary space-y-1">
                <li>• Mine-specific geological conditions and risk factors</li>
                <li>• Implementation timeline and staff adoption rates</li>
                <li>• Integration complexity with existing systems</li>
                <li>• Regulatory environment and compliance requirements</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROIChart;