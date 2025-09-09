import React from 'react';
import Icon from '../../../components/AppIcon';

const ResultsOverview = ({ results }) => {
  if (!results) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  const formatPercentage = (value) => {
    return `${value?.toFixed(1)}%`;
  };

  const overviewMetrics = [
    {
      title: 'Total 5-Year Savings',
      value: formatCurrency(results?.totalSavings),
      change: '+' + formatPercentage(results?.savingsIncrease),
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'ROI After 3 Years',
      value: formatPercentage(results?.roi3Year),
      change: 'Break-even: ' + results?.breakEvenMonths + ' months',
      icon: 'Target',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      title: 'Accident Reduction',
      value: formatPercentage(results?.accidentReduction),
      change: results?.livesProtected + ' lives potentially protected',
      icon: 'Shield',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Implementation Cost',
      value: formatCurrency(results?.implementationCost),
      change: 'Includes training & setup',
      icon: 'Settings',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  return (
    <div className="bg-white rounded-xl geological-shadow-lg p-6 lg:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
          <Icon name="BarChart3" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-primary">Impact Overview</h2>
          <p className="text-sm text-text-secondary">Key metrics for your operation</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {overviewMetrics?.map((metric, index) => (
          <div key={index} className="relative overflow-hidden rounded-lg border border-border p-6 industrial-transition hover:geological-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-text-secondary mb-1">{metric?.title}</p>
                <p className="text-2xl font-bold text-primary mb-2">{metric?.value}</p>
                <p className={`text-sm font-medium ${metric?.color}`}>{metric?.change}</p>
              </div>
              <div className={`w-12 h-12 ${metric?.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon name={metric?.icon} size={20} className={metric?.color} />
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 to-accent/20"></div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/10">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="CheckCircle" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">Projected Impact Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium text-text-secondary">Annual Cost Reduction:</span>
                <span className="ml-2 font-semibold text-success">{formatCurrency(results?.annualSavings)}</span>
              </div>
              <div>
                <span className="font-medium text-text-secondary">Incidents Prevented:</span>
                <span className="ml-2 font-semibold text-primary">{results?.incidentsPrevented}/year</span>
              </div>
              <div>
                <span className="font-medium text-text-secondary">Insurance Savings:</span>
                <span className="ml-2 font-semibold text-accent">{formatCurrency(results?.insuranceSavings)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-accent" />
            <span className="text-sm font-medium text-primary">Implementation Timeline</span>
          </div>
          <p className="text-sm text-text-secondary">Full deployment: {results?.implementationWeeks} weeks</p>
          <p className="text-sm text-text-secondary">First results visible: 2-4 weeks</p>
        </div>
        
        <div className="flex-1 p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-secondary" />
            <span className="text-sm font-medium text-primary">Training Requirements</span>
          </div>
          <p className="text-sm text-text-secondary">Staff training: {results?.trainingHours} hours total</p>
          <p className="text-sm text-text-secondary">Ongoing support included</p>
        </div>
      </div>
    </div>
  );
};

export default ResultsOverview;