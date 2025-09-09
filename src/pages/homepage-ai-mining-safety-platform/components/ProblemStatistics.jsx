import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProblemStatistics = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [counters, setCounters] = useState({
    accidents: 0,
    fatalities: 0,
    costs: 0,
    prevented: 0
  });

  const tabs = [
    {
      id: 'problem',
      label: 'The Problem',
      icon: 'AlertTriangle',
      color: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    {
      id: 'solution',
      label: 'Our Solution',
      icon: 'Shield',
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    }
  ];

  const problemStats = [
    {
      value: 2847,
      label: "Mining Accidents Annually",
      description: "Preventable incidents that could be avoided with predictive technology",
      icon: "AlertCircle",
      color: "text-red-500"
    },
    {
      value: 156,
      label: "Worker Fatalities Per Year",
      description: "Lives lost due to geological hazards and equipment failures",
      icon: "Users",
      color: "text-red-600"
    },
    {
      value: 4.2,
      label: "Billion USD in Annual Losses",
      description: "Economic impact from accidents, downtime, and regulatory penalties",
      icon: "DollarSign",
      color: "text-red-700"
    }
  ];

  const solutionStats = [
    {
      value: 98.7,
      label: "Accident Prevention Rate",
      description: "AI-powered prediction prevents incidents before they occur",
      icon: "Shield",
      color: "text-green-500",
      suffix: "%"
    },
    {
      value: 15,
      label: "Minutes Average Alert Time",
      description: "Early warning system provides critical response time",
      icon: "Clock",
      color: "text-green-600",
      suffix: "min"
    },
    {
      value: 45,
      label: "Cost Reduction Achieved",
      description: "Significant savings through proactive risk management",
      icon: "TrendingDown",
      color: "text-green-700",
      suffix: "%"
    }
  ];

  useEffect(() => {
    const targetValues = activeTab === 0 
      ? { accidents: 2847, fatalities: 156, costs: 4.2, prevented: 0 }
      : { accidents: 0, fatalities: 0, costs: 0, prevented: 98.7 };

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounters({
        accidents: Math.floor(targetValues?.accidents * progress),
        fatalities: Math.floor(targetValues?.fatalities * progress),
        costs: (targetValues?.costs * progress)?.toFixed(1),
        prevented: (targetValues?.prevented * progress)?.toFixed(1)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [activeTab]);

  const currentStats = activeTab === 0 ? problemStats : solutionStats;

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-muted rounded-full px-4 py-2 mb-6">
            <Icon name="BarChart3" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-secondary">Industry Impact Analysis</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Mining Safety Crisis vs AI Solution
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Traditional reactive safety measures are failing. RockGuard AI transforms mining operations with predictive intelligence that prevents accidents before they happen.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 geological-shadow border border-border">
            <div className="flex space-x-2">
              {tabs?.map((tab, index) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === index
                      ? `${tab?.bgColor} ${tab?.color} geological-shadow`
                      : 'text-text-secondary hover:text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={20} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {currentStats?.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 geological-shadow border border-border hover:geological-shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  activeTab === 0 ? 'bg-red-50' : 'bg-green-50'
                }`}>
                  <Icon name={stat?.icon} size={24} className={stat?.color} />
                </div>
                <div className="text-right">
                  <div className={`text-3xl lg:text-4xl font-bold ${stat?.color} mb-1`}>
                    {activeTab === 0 
                      ? (index === 0 ? counters?.accidents?.toLocaleString() 
                         : index === 1 ? counters?.fatalities?.toLocaleString()
                         : `$${counters?.costs}B`)
                      : `${counters?.prevented}${stat?.suffix || ''}`
                    }
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {stat?.label}
              </h3>
              
              <p className="text-text-secondary leading-relaxed">
                {stat?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Visual */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 geological-shadow border border-border">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="AlertTriangle" size={40} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Traditional Reactive Approach</h3>
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-center space-x-3">
                  <Icon name="X" size={16} className="text-red-500" />
                  <span>Responds after incidents occur</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Icon name="X" size={16} className="text-red-500" />
                  <span>Limited predictive capabilities</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Icon name="X" size={16} className="text-red-500" />
                  <span>High human and financial costs</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Icon name="X" size={16} className="text-red-500" />
                  <span>Regulatory compliance challenges</span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="Shield" size={40} className="text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">RockGuard AI Predictive System</h3>
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-center space-x-3">
                  <Icon name="Check" size={16} className="text-green-500" />
                  <span>Prevents incidents before they happen</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Icon name="Check" size={16} className="text-green-500" />
                  <span>Advanced AI-powered predictions</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Icon name="Check" size={16} className="text-green-500" />
                  <span>Significant cost and life savings</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Icon name="Check" size={16} className="text-green-500" />
                  <span>Exceeds regulatory standards</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 pt-8 border-t border-border">
            <p className="text-lg text-text-secondary mb-6">
              Ready to transform your mining operation's safety approach?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2">
                <Icon name="Calculator" size={20} />
                <span>Calculate Your ROI</span>
              </button>
              <button className="border border-border text-primary px-8 py-3 rounded-xl font-semibold hover:bg-muted transition-colors flex items-center justify-center space-x-2">
                <Icon name="Play" size={20} />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatistics;