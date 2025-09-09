import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SensitivityAnalysis = ({ baseResults, onSensitivityChange }) => {
  const [sensitivityFactors, setSensitivityFactors] = useState({
    implementationDelay: 0,
    adoptionRate: 100,
    incidentReduction: baseResults?.accidentReduction || 85,
    costInflation: 0,
    maintenanceCosts: 100
  });

  if (!baseResults) return null;

  const handleFactorChange = (factor, value) => {
    const newFactors = {
      ...sensitivityFactors,
      [factor]: parseFloat(value) || 0
    };
    setSensitivityFactors(newFactors);
    
    // Calculate adjusted results
    const adjustedResults = calculateAdjustedResults(baseResults, newFactors);
    onSensitivityChange?.(adjustedResults);
  };

  const calculateAdjustedResults = (base, factors) => {
    const delayMultiplier = 1 + (factors?.implementationDelay / 12);
    const adoptionMultiplier = factors?.adoptionRate / 100;
    const reductionMultiplier = factors?.incidentReduction / base?.accidentReduction;
    const inflationMultiplier = 1 + (factors?.costInflation / 100);
    const maintenanceMultiplier = factors?.maintenanceCosts / 100;

    return {
      ...base,
      implementationCost: base?.implementationCost * inflationMultiplier,
      annualSavings: base?.annualSavings * adoptionMultiplier * reductionMultiplier,
      breakEvenMonths: Math.round(base?.breakEvenMonths * delayMultiplier / adoptionMultiplier),
      roi3Year: base?.roi3Year * adoptionMultiplier * reductionMultiplier / inflationMultiplier,
      accidentReduction: factors?.incidentReduction,
      maintenanceCost: base?.implementationCost * 0.15 * maintenanceMultiplier
    };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  // Generate scenario data for visualization
  const scenarioData = [
    { scenario: 'Conservative', roi: baseResults?.roi3Year * 0.7, savings: baseResults?.annualSavings * 0.7, risk: 'Low' },
    { scenario: 'Expected', roi: baseResults?.roi3Year, savings: baseResults?.annualSavings, risk: 'Medium' },
    { scenario: 'Optimistic', roi: baseResults?.roi3Year * 1.3, savings: baseResults?.annualSavings * 1.3, risk: 'Medium' },
    { scenario: 'Best Case', roi: baseResults?.roi3Year * 1.6, savings: baseResults?.annualSavings * 1.6, risk: 'High' }
  ];

  const adjustedResults = calculateAdjustedResults(baseResults, sensitivityFactors);

  return (
    <div className="bg-white rounded-xl geological-shadow-lg p-6 lg:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
          <Icon name="Sliders" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-primary">Sensitivity Analysis</h2>
          <p className="text-sm text-text-secondary">Adjust variables to see impact on ROI projections</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sensitivity Controls */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-primary mb-4">Adjustment Factors</h3>
          
          <div className="space-y-4">
            <Input
              label="Implementation Delay (months)"
              type="number"
              description="Additional months beyond planned timeline"
              value={sensitivityFactors?.implementationDelay}
              onChange={(e) => handleFactorChange('implementationDelay', e?.target?.value)}
              min="0"
              max="12"
              step="0.5"
            />

            <Input
              label="Staff Adoption Rate (%)"
              type="number"
              description="Percentage of expected user adoption"
              value={sensitivityFactors?.adoptionRate}
              onChange={(e) => handleFactorChange('adoptionRate', e?.target?.value)}
              min="50"
              max="100"
              step="5"
            />

            <Input
              label="Incident Reduction Rate (%)"
              type="number"
              description="Expected safety improvement percentage"
              value={sensitivityFactors?.incidentReduction}
              onChange={(e) => handleFactorChange('incidentReduction', e?.target?.value)}
              min="60"
              max="95"
              step="1"
            />

            <Input
              label="Cost Inflation (%)"
              type="number"
              description="Annual cost increase factor"
              value={sensitivityFactors?.costInflation}
              onChange={(e) => handleFactorChange('costInflation', e?.target?.value)}
              min="0"
              max="20"
              step="0.5"
            />

            <Input
              label="Maintenance Cost Factor (%)"
              type="number"
              description="Ongoing maintenance as % of implementation"
              value={sensitivityFactors?.maintenanceCosts}
              onChange={(e) => handleFactorChange('maintenanceCosts', e?.target?.value)}
              min="80"
              max="120"
              step="5"
            />
          </div>

          {/* Adjusted Results Summary */}
          <div className="bg-muted rounded-lg p-4 mt-6">
            <h4 className="font-semibold text-primary mb-3">Adjusted Projections</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Break-even Period:</span>
                <span className="font-medium text-primary">{adjustedResults?.breakEvenMonths} months</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">3-Year ROI:</span>
                <span className="font-medium text-accent">{adjustedResults?.roi3Year?.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Annual Savings:</span>
                <span className="font-medium text-success">{formatCurrency(adjustedResults?.annualSavings)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Incident Reduction:</span>
                <span className="font-medium text-primary">{adjustedResults?.accidentReduction?.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scenario Visualization */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Scenario Analysis</h3>
          
          <div className="h-64 w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scenarioData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="scenario" 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'roi' ? `${value?.toFixed(1)}%` : formatCurrency(value),
                    name === 'roi' ? 'ROI' : 'Annual Savings'
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="roi" 
                  stroke="#4A90E2" 
                  strokeWidth={3}
                  dot={{ fill: '#4A90E2', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Scenario Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scenarioData?.map((scenario, index) => (
              <div key={index} className="p-4 border border-border rounded-lg hover:geological-shadow industrial-transition">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-primary">{scenario?.scenario}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    scenario?.risk === 'Low' ? 'bg-success/10 text-success' :
                    scenario?.risk === 'Medium'? 'bg-accent/10 text-accent' : 'bg-warning/10 text-warning'
                  }`}>
                    {scenario?.risk} Risk
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">ROI:</span>
                    <span className="font-medium">{scenario?.roi?.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Savings:</span>
                    <span className="font-medium">{formatCurrency(scenario?.savings)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Risk Factors */}
          <div className="mt-6 p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div>
                <h4 className="font-medium text-primary mb-2">Key Risk Factors</h4>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• Geological complexity may affect sensor placement</li>
                  <li>• Staff training timeline impacts adoption speed</li>
                  <li>• Integration with legacy systems may require additional time</li>
                  <li>• Regulatory approval processes vary by region</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensitivityAnalysis;