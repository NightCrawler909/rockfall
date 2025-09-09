import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TechnologyOverview = () => {
  const [activeTab, setActiveTab] = useState('ml-algorithms');

  const technologyTabs = [
    {
      id: 'ml-algorithms',
      name: 'ML Algorithms',
      icon: 'Brain',
      description: 'Advanced machine learning models for geological pattern recognition'
    },
    {
      id: 'sensor-integration',
      name: 'Sensor Integration',
      icon: 'Radar',
      description: 'Real-time data collection from multiple geological sensors'
    },
    {
      id: 'predictive-modeling',
      name: 'Predictive Modeling',
      icon: 'TrendingUp',
      description: 'Sophisticated algorithms for risk assessment and forecasting'
    },
    {
      id: 'alert-systems',
      name: 'Alert Systems',
      icon: 'Bell',
      description: 'Intelligent notification and emergency response protocols'
    }
  ];

  const technologyContent = {
    'ml-algorithms': {
      title: 'Machine Learning Algorithms',
      subtitle: 'Deep Neural Networks for Geological Analysis',
      features: [
        {
          name: 'Convolutional Neural Networks (CNN)',
          description: 'Processes seismic wave patterns and geological imagery to identify potential hazard signatures',
          accuracy: '99.2%',
          icon: 'Layers'
        },
        {
          name: 'Recurrent Neural Networks (RNN)',
          description: 'Analyzes time-series geological data to predict future stability conditions',
          accuracy: '97.8%',
          icon: 'RotateCcw'
        },
        {
          name: 'Random Forest Ensemble',
          description: 'Combines multiple decision trees for robust risk classification and uncertainty quantification',
          accuracy: '98.5%',
          icon: 'TreePine'
        },
        {
          name: 'Support Vector Machines',
          description: 'Classifies geological formations and identifies anomalous patterns in sensor data',
          accuracy: '96.7%',
          icon: 'Target'
        }
      ],
      metrics: [
        { label: 'Training Data Points', value: '2.3M+', icon: 'Database' },
        { label: 'Model Parameters', value: '847K', icon: 'Settings' },
        { label: 'Processing Speed', value: '0.3ms', icon: 'Zap' },
        { label: 'Memory Usage', value: '1.2GB', icon: 'HardDrive' }
      ]
    },
    'sensor-integration': {
      title: 'Sensor Integration Platform',
      subtitle: 'Multi-Modal Data Acquisition & Processing',
      features: [
        {
          name: 'Seismic Monitoring Arrays',
          description: 'High-frequency accelerometers and geophones for ground motion detection',
          accuracy: '0.001g sensitivity',
          icon: 'Activity'
        },
        {
          name: 'Ground Penetrating Radar',
          description: 'Subsurface imaging for cavity detection and structural integrity assessment',
          accuracy: '2cm resolution',
          icon: 'Radar'
        },
        {
          name: 'Environmental Sensors',
          description: 'Temperature, humidity, and gas concentration monitoring for comprehensive analysis',
          accuracy: '±0.1°C precision',
          icon: 'Thermometer'
        },
        {
          name: 'Strain Gauge Networks',
          description: 'Structural deformation monitoring with wireless mesh connectivity',
          accuracy: '1 microstrain',
          icon: 'Gauge'
        }
      ],
      metrics: [
        { label: 'Sensor Types', value: '12+', icon: 'Cpu' },
        { label: 'Data Points/Sec', value: '10K+', icon: 'BarChart3' },
        { label: 'Network Range', value: '5km', icon: 'Wifi' },
        { label: 'Battery Life', value: '2 years', icon: 'Battery' }
      ]
    },
    'predictive-modeling': {
      title: 'Predictive Modeling Engine',
      subtitle: 'Advanced Risk Assessment & Forecasting',
      features: [
        {
          name: 'Geological Stability Index',
          description: 'Proprietary algorithm combining multiple geological factors into unified risk score',
          accuracy: '94% correlation',
          icon: 'BarChart'
        },
        {
          name: 'Failure Mode Analysis',
          description: 'Identifies specific failure mechanisms and their probability distributions',
          accuracy: '89% precision',
          icon: 'AlertTriangle'
        },
        {
          name: 'Temporal Risk Modeling',
          description: 'Time-based risk evolution with confidence intervals and uncertainty bounds',
          accuracy: '92% accuracy',
          icon: 'Clock'
        },
        {
          name: 'Spatial Risk Mapping',
          description: 'Geographic risk distribution with high-resolution hazard zone identification',
          accuracy: '5m resolution',
          icon: 'Map'
        }
      ],
      metrics: [
        { label: 'Prediction Horizon', value: '72 hours', icon: 'Calendar' },
        { label: 'False Positive Rate', value: '<2%', icon: 'CheckCircle' },
        { label: 'Early Warning Time', value: '4-6 hours', icon: 'Clock' },
        { label: 'Risk Categories', value: '8 levels', icon: 'Layers' }
      ]
    },
    'alert-systems': {
      title: 'Intelligent Alert Systems',
      subtitle: 'Multi-Channel Emergency Response Platform',
      features: [
        {
          name: 'Graduated Alert Protocols',
          description: 'Tiered warning system with escalating response procedures based on risk severity',
          accuracy: '100% delivery',
          icon: 'AlertCircle'
        },
        {
          name: 'Multi-Channel Notifications',
          description: 'SMS, email, mobile app, and on-site alarm integration for comprehensive coverage',
          accuracy: '<30s delivery',
          icon: 'MessageSquare'
        },
        {
          name: 'Automated Evacuation Plans',
          description: 'Dynamic route optimization and personnel tracking during emergency situations',
          accuracy: '95% efficiency',
          icon: 'Route'
        },
        {
          name: 'Integration APIs',
          description: 'Seamless connection with existing safety systems and emergency response protocols',
          accuracy: '99.9% uptime',
          icon: 'Link'
        }
      ],
      metrics: [
        { label: 'Response Time', value: '<15s', icon: 'Timer' },
        { label: 'Delivery Channels', value: '6+', icon: 'Send' },
        { label: 'Personnel Capacity', value: '5000+', icon: 'Users' },
        { label: 'System Reliability', value: '99.99%', icon: 'Shield' }
      ]
    }
  };

  const activeContent = technologyContent?.[activeTab];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
              <Icon name="Cpu" size={24} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-600 font-semibold text-lg">Core Technology</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Advanced AI Architecture
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Explore the sophisticated technology stack that powers RockGuard AI's predictive capabilities, 
            from machine learning algorithms to real-time sensor integration.
          </p>
        </div>

        {/* Technology Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {technologyTabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                  activeTab === tab?.id
                    ? 'bg-slate-900 border-slate-900 text-white' :'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon name={tab?.icon} size={20} />
                <div className="text-left">
                  <div className="font-semibold">{tab?.name}</div>
                  <div className={`text-sm ${activeTab === tab?.id ? 'text-slate-300' : 'text-slate-500'}`}>
                    {tab?.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Content */}
        <div className="bg-slate-50 rounded-2xl p-8 lg:p-12">
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">{activeContent?.title}</h3>
            <p className="text-xl text-slate-600">{activeContent?.subtitle}</p>
          </div>

          {/* Features Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {activeContent?.features?.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={feature?.icon} size={20} className="text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-900 mb-2">{feature?.name}</h4>
                    <p className="text-slate-600 mb-3">{feature?.description}</p>
                    <div className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={16} className="text-green-500" />
                      <span className="text-sm font-medium text-green-600">{feature?.accuracy}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {activeContent?.metrics?.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon name={metric?.icon} size={24} color="white" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">{metric?.value}</div>
                <div className="text-sm text-slate-600">{metric?.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyOverview;