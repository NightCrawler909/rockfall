
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const TechnologyPreview = () => {
  const [activeCard, setActiveCard] = useState(0);

  const capabilities = [
    {
      id: 'prediction',
      title: 'Geological Risk Prediction',
      description: 'Advanced AI algorithms analyze geological data patterns to predict potential hazards up to 72 hours in advance, enabling proactive safety measures.',
      icon: 'Brain',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      features: [
        'Real-time geological data analysis',
        'Machine learning pattern recognition',
        '72-hour advance warning system',
        '99.2% prediction accuracy rate'
      ],
      metrics: {
        accuracy: '99.2%',
        warning: '72hrs',
        processing: '< 5sec'
      }
    },
    {
      id: 'alerts',
      title: 'Real-Time Alert Systems',
      description: 'Instant notification system delivers critical safety alerts through multiple channels, ensuring rapid response and evacuation when needed.',
      icon: 'Bell',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      features: [
        'Multi-channel alert delivery',
        'Priority-based notification system',
        'Automated evacuation protocols',
        'Mobile and desktop integration'
      ],
      metrics: {
        response: '< 15min',
        channels: '5+',
        coverage: '100%'
      }
    },
    {
      id: 'integration',
      title: 'Integration Compatibility',
      description: 'Seamless integration with existing mining equipment, IoT sensors, and enterprise systems through robust APIs and standardized protocols.',
      icon: 'Zap',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      features: [
        'RESTful API architecture',
        'IoT sensor compatibility',
        'Enterprise system integration',
        'Cloud and on-premise deployment'
      ],
      metrics: {
        apis: '50+',
        uptime: '99.9%',
        deployment: '< 24hrs'
      }
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 geological-shadow">
            <Icon name="Cpu" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-secondary">Core Technology</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            AI-Powered Safety Capabilities
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Three core technologies working in harmony to create the most advanced mining safety platform ever developed.
          </p>
        </div>

        {/* Technology Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {capabilities?.map((capability, index) => (
            <div
              key={capability?.id}
              className={`bg-white rounded-2xl p-8 border-2 transition-all duration-500 cursor-pointer group ${
                activeCard === index
                  ? `${capability?.borderColor} geological-shadow-lg transform -translate-y-2`
                  : 'border-border hover:border-accent/30 geological-shadow hover:geological-shadow-lg'
              }`}
              onMouseEnter={() => setActiveCard(index)}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${capability?.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={capability?.icon} size={28} className={capability?.color} />
                </div>
                
                {activeCard === index && (
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-500 font-medium">ACTIVE</span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                {capability?.title}
              </h3>
              
              <p className="text-text-secondary mb-6 leading-relaxed">
                {capability?.description}
              </p>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {capability?.features?.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${capability?.color?.replace('text-', 'bg-')}`}></div>
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                {Object.entries(capability?.metrics)?.map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className={`text-lg font-bold ${capability?.color}`}>{value}</div>
                    <div className="text-xs text-text-secondary capitalize">{key}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Demo Section */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 geological-shadow border border-border">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-4 py-2 mb-6">
                <Icon name="Play" size={16} className="text-accent" />
                <span className="text-sm font-medium text-accent">Live Technology Demo</span>
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Experience RockGuard AI in Action
              </h3>
              
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                See how our AI technology processes real geological data, identifies potential risks, and delivers actionable insights to mining operations worldwide.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Icon name="Check" size={16} className="text-green-500" />
                  </div>
                  <span className="text-text-secondary">Real-time data processing simulation</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Icon name="Check" size={16} className="text-green-500" />
                  </div>
                  <span className="text-text-secondary">Interactive risk visualization dashboard</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Icon name="Check" size={16} className="text-green-500" />
                  </div>
                  <span className="text-text-secondary">Live alert system demonstration</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/interactive-dashboard-demo">
                  <button className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center space-x-2 w-full sm:w-auto justify-center">
                    <Icon name="Monitor" size={20} />
                    <span>Launch Interactive Demo</span>
                  </button>
                </Link>
                
                <Link to="/solution-deep-dive-ai-technology-showcase">
                  <button className="border border-border text-primary px-8 py-4 rounded-xl font-semibold hover:bg-muted transition-colors flex items-center space-x-2 w-full sm:w-auto justify-center">
                    <Icon name="BookOpen" size={20} />
                    <span>Technical Deep Dive</span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Content - Demo Preview */}
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border border-border">
                {/* Mock Dashboard */}
                <div className="bg-white rounded-xl p-4 mb-4 geological-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-primary">Risk Assessment Dashboard</h4>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-500">LIVE</span>
                    </div>
                  </div>
                  
                  {/* Mock Chart */}
                  <div className="h-32 bg-gradient-to-r from-green-100 via-yellow-100 to-red-100 rounded-lg relative overflow-hidden">
                    <div className="absolute inset-0 flex items-end justify-around p-4">
                      <div className="w-4 bg-green-500 rounded-t" style={{height: '60%'}}></div>
                      <div className="w-4 bg-green-500 rounded-t" style={{height: '40%'}}></div>
                      <div className="w-4 bg-yellow-500 rounded-t" style={{height: '70%'}}></div>
                      <div className="w-4 bg-yellow-500 rounded-t" style={{height: '55%'}}></div>
                      <div className="w-4 bg-red-500 rounded-t animate-pulse" style={{height: '85%'}}></div>
                    </div>
                  </div>
                </div>

                {/* Alert Panel */}
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <div className="flex items-center space-x-3">
                    <Icon name="AlertTriangle" size={20} className="text-red-500" />
                    <div>
                      <div className="font-semibold text-red-700">High Risk Alert</div>
                      <div className="text-sm text-red-600">Geological instability detected - Sector 7</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Metrics */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 geological-shadow border border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">98.7%</div>
                  <div className="text-xs text-text-secondary">Accuracy</div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 geological-shadow border border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">24/7</div>
                  <div className="text-xs text-text-secondary">Monitoring</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyPreview;