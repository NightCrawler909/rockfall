import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const ImpactMetrics = () => {
  const [counters, setCounters] = useState({
    accidents: 0,
    savings: 0,
    lives: 0,
    implementations: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  const metrics = [
    {
      id: 'accidents',
      value: 87,
      suffix: '%',
      label: 'Accident Reduction',
      description: 'Decrease in mining incidents through predictive AI technology',
      icon: 'TrendingDown',
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      id: 'savings',
      value: 4.2,
      prefix: '₹', // INR
      suffix: 'Cr', // Changed from 'M' to 'Cr'
      label: 'Average Cost Savings',
      description: 'Annual savings per mining operation through prevention',
      icon: 'DollarSign',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'lives',
      value: 50000,
      suffix: '+',
      label: 'Lives Protected',
      description: 'Workers safeguarded by RockGuard AI systems globally',
      icon: 'Users',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'implementations',
      value: 98,
      suffix: '%',
      label: 'Success Rate',
      description: 'Successful implementations with measurable safety improvements',
      icon: 'CheckCircle',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    }
  ];

  const benefits = [
    {
      category: 'Safety Benefits',
      items: [
        { label: 'Accident Prevention Rate', value: '98.7%', trend: 'up' },
        { label: 'Early Warning Time', value: '72 hours', trend: 'up' },
        { label: 'False Positive Rate', value: '< 2%', trend: 'down' },
        { label: 'Response Time', value: '< 15 min', trend: 'down' }
      ],
      icon: 'Shield',
      color: 'text-green-500'
    },
    {
      category: 'Financial Benefits',
      items: [
        { label: 'ROI Achievement', value: '340%', trend: 'up' },
        { label: 'Cost Reduction', value: '45%', trend: 'down' },
        { label: 'Insurance Savings', value: '25%', trend: 'down' },
        { label: 'Payback Period', value: '8 months', trend: 'down' }
      ],
      icon: 'TrendingUp',
      color: 'text-blue-500'
    },
    {
      category: 'Operational Benefits',
      items: [
        { label: 'System Uptime', value: '99.9%', trend: 'up' },
        { label: 'Implementation Time', value: '2 weeks', trend: 'down' },
        { label: 'Training Required', value: '4 hours', trend: 'down' },
        { label: 'Integration Success', value: '100%', trend: 'up' }
      ],
      icon: 'Settings',
      color: 'text-purple-500'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('impact-metrics');
    if (element) {
      observer?.observe(element);
    }

    return () => {
      if (element) {
        observer?.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const targetValues = {
      accidents: 87,
      savings: 4.2,
      lives: 50000,
      implementations: 98
    };

    const duration = 2500;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounters({
        accidents: Math.floor(targetValues?.accidents * progress),
        savings: (targetValues?.savings * progress)?.toFixed(1),
        lives: Math.floor(targetValues?.lives * progress),
        implementations: Math.floor(targetValues?.implementations * progress)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isVisible]);

  const formatValue = (metric) => {
    let value;
    switch (metric?.id) {
      case 'accidents':
        value = counters?.accidents;
        break;
      case 'savings':
        value = counters?.savings;
        break;
      case 'lives':
        value = counters?.lives?.toLocaleString();
        break;
      case 'implementations':
        value = counters?.implementations;
        break;
      default:
        value = 0;
    }
    // Add INR formatting for savings
    if (metric?.id === 'savings') {
      return `₹${value}Cr`;
    }
    return `${metric?.prefix || ''}${value}${metric?.suffix || ''}`;
  };

  return (
    <section id="impact-metrics" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 geological-shadow">
            <Icon name="BarChart3" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-secondary">Measurable Impact</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Quantified Safety Improvements
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Real data from mining operations worldwide demonstrates the transformative impact of RockGuard AI on safety, costs, and operational efficiency.
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {metrics?.map((metric) => (
            <div
              key={metric?.id}
              className="bg-white rounded-2xl p-8 geological-shadow border border-border hover:geological-shadow-lg transition-all duration-300 group text-center"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${metric?.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={metric?.icon} size={28} className={metric?.color} />
              </div>
              
              <div className={`text-4xl lg:text-5xl font-bold mb-2 ${metric?.color}`}>
                {formatValue(metric)}
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {metric?.label}
              </h3>
              
              <p className="text-text-secondary leading-relaxed">
                {metric?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Benefits */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {benefits?.map((benefit, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 geological-shadow border border-border">
              <div className="flex items-center space-x-3 mb-8">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  benefit?.color === 'text-green-500' ? 'bg-green-50' :
                  benefit?.color === 'text-blue-500'? 'bg-blue-50' : 'bg-purple-50'
                }`}>
                  <Icon name={benefit?.icon} size={24} className={benefit?.color} />
                </div>
                <h3 className="text-xl font-bold text-primary">{benefit?.category}</h3>
              </div>
              
              <div className="space-y-4">
                {benefit?.items?.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                    <div>
                      <div className="font-medium text-primary">{item?.label}</div>
                      <div className={`text-2xl font-bold ${benefit?.color}`}>{item?.value}</div>
                    </div>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      item?.trend === 'up' ? 'bg-green-50' : 'bg-red-50'
                    }`}>
                      <Icon 
                        name={item?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                        size={16} 
                        className={item?.trend === 'up' ? 'text-green-500' : 'text-red-500'} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ROI Calculator CTA */}
        <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2 mb-6">
                <Icon name="Calculator" size={16} />
                <span className="text-sm font-medium">ROI Calculator</span>
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                Calculate Your Potential Savings
              </h3>
              
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Discover how much RockGuard AI could save your mining operation in accident prevention, insurance costs, and operational efficiency.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">340%</div>
                  <div className="text-white/80">Average ROI</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">8 months</div>
                  <div className="text-white/80">Payback Period</div>
                </div>
              </div>

              <Link to="/impact-roi-calculator">
                <button className="bg-secondary text-white px-8 py-4 rounded-xl font-semibold hover:bg-secondary/90 transition-colors flex items-center space-x-2">
                  <Icon name="Calculator" size={20} />
                  <span>Calculate Your ROI</span>
                  <Icon name="ArrowRight" size={16} />
                </button>
              </Link>
            </div>

            <div className="relative">
              {/* Mock Calculator Interface */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="bg-white rounded-xl p-6 text-primary">
                  <h4 className="font-bold mb-4">Quick ROI Estimate</h4>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Annual Safety Costs:</span>
                      <span className="font-semibold">$2.5M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Potential Savings:</span>
                      <span className="font-semibold text-green-500">$1.1M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Implementation Cost:</span>
                      <span className="font-semibold">$320K</span>
                    </div>
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-lg">
                        <span className="font-bold">Net Annual Benefit:</span>
                        <span className="font-bold text-green-500">$780K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-secondary rounded-xl p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">340%</div>
                  <div className="text-xs">ROI</div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                <div className="text-center">
                  <div className="text-2xl font-bold">8mo</div>
                  <div className="text-xs">Payback</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;