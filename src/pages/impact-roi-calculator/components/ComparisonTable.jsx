import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparisonTable = ({ results }) => {
  const [activeTab, setActiveTab] = useState('financial');

  if (!results) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  const formatPercentage = (value) => {
    return `${value?.toFixed(1)}%`;
  };

  const tabs = [
    { id: 'financial', label: 'Financial Impact', icon: 'DollarSign' },
    { id: 'safety', label: 'Safety Metrics', icon: 'Shield' },
    { id: 'operational', label: 'Operational', icon: 'Settings' },
    { id: 'competitive', label: 'vs Alternatives', icon: 'Zap' }
  ];

  const financialData = [
    {
      metric: 'Annual Monitoring Costs',
      current: formatCurrency(results?.currentMonitoringCosts),
      withRockGuard: formatCurrency(results?.currentMonitoringCosts * 0.7),
      savings: formatCurrency(results?.currentMonitoringCosts * 0.3),
      improvement: '30% reduction'
    },
    {
      metric: 'Insurance Premiums',
      current: formatCurrency(results?.currentInsurancePremium),
      withRockGuard: formatCurrency(results?.currentInsurancePremium * 0.75),
      savings: formatCurrency(results?.insuranceSavings),
      improvement: '25% reduction'
    },
    {
      metric: 'Incident Response Costs',
      current: formatCurrency(results?.incidentCosts),
      withRockGuard: formatCurrency(results?.incidentCosts * 0.2),
      savings: formatCurrency(results?.incidentCosts * 0.8),
      improvement: '80% reduction'
    },
    {
      metric: 'Compliance Fines',
      current: formatCurrency(results?.complianceFines || 25000),
      withRockGuard: formatCurrency((results?.complianceFines || 25000) * 0.1),
      savings: formatCurrency((results?.complianceFines || 25000) * 0.9),
      improvement: '90% reduction'
    },
    {
      metric: 'Downtime Costs',
      current: formatCurrency(results?.downtimeCosts),
      withRockGuard: formatCurrency(results?.downtimeCosts * 0.3),
      savings: formatCurrency(results?.downtimeCosts * 0.7),
      improvement: '70% reduction'
    }
  ];

  const safetyData = [
    {
      metric: 'Safety Incidents (Annual)',
      current: `${results?.currentIncidents} incidents`,
      withRockGuard: `${Math.round(results?.currentIncidents * 0.15)} incidents`,
      savings: `${results?.incidentsPrevented} prevented`,
      improvement: formatPercentage(results?.accidentReduction) + ' reduction'
    },
    {
      metric: 'Near-Miss Detection',
      current: '40% detection rate',
      withRockGuard: '95% detection rate',
      savings: '55% improvement',
      improvement: '2.4x better'
    },
    {
      metric: 'Response Time',
      current: '15-30 minutes',
      withRockGuard: '30-60 seconds',
      savings: '14-29 minutes faster',
      improvement: '95% faster'
    },
    {
      metric: 'Risk Assessment Accuracy',
      current: '65% accuracy',
      withRockGuard: '94% accuracy',
      savings: '29% improvement',
      improvement: '1.4x more accurate'
    },
    {
      metric: 'Worker Confidence Index',
      current: '6.2/10',
      withRockGuard: '8.7/10',
      savings: '+2.5 points',
      improvement: '40% increase'
    }
  ];

  const operationalData = [
    {
      metric: 'Monitoring Coverage',
      current: '60% of mine area',
      withRockGuard: '98% of mine area',
      savings: '+38% coverage',
      improvement: '1.6x better'
    },
    {
      metric: 'Data Processing Speed',
      current: '5-10 minutes delay',
      withRockGuard: 'Real-time processing',
      savings: '5-10 minutes saved',
      improvement: 'Instant alerts'
    },
    {
      metric: 'Maintenance Efficiency',
      current: 'Reactive maintenance',
      withRockGuard: 'Predictive maintenance',
      savings: '40% cost reduction',
      improvement: 'Proactive approach'
    },
    {
      metric: 'Staff Training Time',
      current: '80 hours/year',
      withRockGuard: '24 hours/year',
      savings: '56 hours saved',
      improvement: '70% reduction'
    },
    {
      metric: 'Reporting Automation',
      current: '20% automated',
      withRockGuard: '95% automated',
      savings: '75% improvement',
      improvement: '4.8x more efficient'
    }
  ];

  const competitiveData = [
    {
      metric: 'Implementation Cost',
      current: 'Traditional Systems: $500K+',
      withRockGuard: formatCurrency(results?.implementationCost),
      savings: formatCurrency(500000 - results?.implementationCost),
      improvement: '40% less expensive'
    },
    {
      metric: 'Setup Time',
      current: 'Competitors: 6-12 months',
      withRockGuard: `${results?.implementationWeeks} weeks`,
      savings: '4-10 months faster',
      improvement: '75% faster deployment'
    },
    {
      metric: 'Accuracy Rate',
      current: 'Industry Average: 78%',
      withRockGuard: '94% accuracy',
      savings: '+16% improvement',
      improvement: '20% more accurate'
    },
    {
      metric: 'False Positive Rate',
      current: 'Typical Systems: 25%',
      withRockGuard: '6% false positives',
      savings: '19% improvement',
      improvement: '76% reduction'
    },
    {
      metric: 'Ongoing Support',
      current: 'Limited support',
      withRockGuard: '24/7 AI monitoring',
      savings: 'Continuous support',
      improvement: 'Always available'
    }
  ];

  const getTabData = () => {
    switch (activeTab) {
      case 'financial': return financialData;
      case 'safety': return safetyData;
      case 'operational': return operationalData;
      case 'competitive': return competitiveData;
      default: return financialData;
    }
  };

  return (
    <div className="bg-white rounded-xl geological-shadow-lg p-6 lg:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
          <Icon name="BarChart" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-primary">Detailed Comparison Analysis</h2>
          <p className="text-sm text-text-secondary">Current state vs RockGuard AI implementation</p>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-6 p-1 bg-muted rounded-lg">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium industrial-transition ${
              activeTab === tab?.id
                ? 'bg-white text-primary geological-shadow'
                : 'text-text-secondary hover:text-primary hover:bg-white/50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="hidden sm:inline">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-primary">Metric</th>
              <th className="text-left py-3 px-4 font-semibold text-text-secondary">Current State</th>
              <th className="text-left py-3 px-4 font-semibold text-accent">With RockGuard AI</th>
              <th className="text-left py-3 px-4 font-semibold text-success">Impact</th>
              <th className="text-left py-3 px-4 font-semibold text-secondary">Improvement</th>
            </tr>
          </thead>
          <tbody>
            {getTabData()?.map((row, index) => (
              <tr key={index} className="border-b border-border/50 hover:bg-muted/30 industrial-transition">
                <td className="py-4 px-4 font-medium text-primary">{row?.metric}</td>
                <td className="py-4 px-4 text-text-secondary">{row?.current}</td>
                <td className="py-4 px-4 text-accent font-medium">{row?.withRockGuard}</td>
                <td className="py-4 px-4 text-success font-medium">{row?.savings}</td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                    {row?.improvement}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="p-4 bg-gradient-to-r from-success/10 to-success/5 rounded-lg border border-success/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-primary">Total Annual Savings</span>
          </div>
          <p className="text-xl font-bold text-success">{formatCurrency(results?.annualSavings)}</p>
        </div>

        <div className="p-4 bg-gradient-to-r from-accent/10 to-accent/5 rounded-lg border border-accent/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Shield" size={16} className="text-accent" />
            <span className="text-sm font-medium text-primary">Lives Protected</span>
          </div>
          <p className="text-xl font-bold text-accent">{results?.livesProtected} annually</p>
        </div>

        <div className="p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Payback Period</span>
          </div>
          <p className="text-xl font-bold text-primary">{results?.breakEvenMonths} months</p>
        </div>
      </div>
      {/* Export Options */}
      <div className="flex flex-col sm:flex-row gap-4 mt-6 pt-6 border-t border-border">
        <Button variant="outline" iconName="Download" iconPosition="left">
          Export Detailed Report
        </Button>
        <Button variant="outline" iconName="Share" iconPosition="left">
          Share Analysis
        </Button>
        <Button variant="default" iconName="Calendar" iconPosition="left" className="bg-secondary hover:bg-secondary/90">
          Schedule Consultation
        </Button>
      </div>
    </div>
  );
};

export default ComparisonTable;