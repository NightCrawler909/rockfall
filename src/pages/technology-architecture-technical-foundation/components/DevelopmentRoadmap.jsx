import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DevelopmentRoadmap = () => {
  const [selectedQuarter, setSelectedQuarter] = useState('q1-2025');

  const roadmapData = [
    {
      quarter: 'q1-2025',
      period: 'Q1 2025',
      status: 'current',
      milestones: [
        {
          title: 'Enhanced Prediction Models',
          description: 'Improved accuracy with advanced deep learning algorithms',
          progress: 75,
          priority: 'high',
          category: 'AI/ML'
        },
        {
          title: 'Mobile App v2.0',
          description: 'Native mobile applications for iOS and Android',
          progress: 60,
          priority: 'high',
          category: 'Mobile'
        },
        {
          title: 'API Gateway Optimization',
          description: 'Enhanced performance and security for API endpoints',
          progress: 90,
          priority: 'medium',
          category: 'Infrastructure'
        }
      ]
    },
    {
      quarter: 'q2-2025',
      period: 'Q2 2025',
      status: 'planned',
      milestones: [
        {
          title: 'Edge Computing Expansion',
          description: 'Distributed processing capabilities for remote mining sites',
          progress: 0,
          priority: 'high',
          category: 'Infrastructure'
        },
        {
          title: 'Advanced Analytics Dashboard',
          description: 'Real-time data visualization and reporting tools',
          progress: 0,
          priority: 'medium',
          category: 'Analytics'
        },
        {
          title: 'Multi-language Support',
          description: 'Localization for global mining operations',
          progress: 0,
          priority: 'low',
          category: 'Localization'
        }
      ]
    },
    {
      quarter: 'q3-2025',
      period: 'Q3 2025',
      status: 'planned',
      milestones: [
        {
          title: 'Blockchain Integration',
          description: 'Immutable audit trails and data integrity verification',
          progress: 0,
          priority: 'medium',
          category: 'Security'
        },
        {
          title: 'AR/VR Visualization',
          description: 'Augmented reality for geological data visualization',
          progress: 0,
          priority: 'high',
          category: 'Innovation'
        },
        {
          title: 'Automated Reporting',
          description: 'AI-generated compliance and safety reports',
          progress: 0,
          priority: 'medium',
          category: 'Automation'
        }
      ]
    },
    {
      quarter: 'q4-2025',
      period: 'Q4 2025',
      status: 'planned',
      milestones: [
        {
          title: 'Quantum Computing Research',
          description: 'Exploring quantum algorithms for complex geological modeling',
          progress: 0,
          priority: 'low',
          category: 'Research'
        },
        {
          title: 'Global Deployment Platform',
          description: 'Multi-region cloud infrastructure for worldwide operations',
          progress: 0,
          priority: 'high',
          category: 'Infrastructure'
        },
        {
          title: 'Industry Partnerships',
          description: 'Strategic integrations with major mining equipment manufacturers',
          progress: 0,
          priority: 'high',
          category: 'Partnerships'
        }
      ]
    }
  ];

  const researchInitiatives = [
    {
      title: 'Geological Pattern Recognition',
      institution: 'MIT Mining Research Lab',
      status: 'Active',
      funding: '₹2.5M',
      timeline: '2024-2026',
      description: 'Advanced machine learning for geological hazard prediction'
    },
    {
      title: 'Sensor Network Optimization',
      institution: 'Stanford AI Lab',
      status: 'Active',
      funding: '₹1.8M',
      timeline: '2024-2025',
      description: 'Optimizing IoT sensor placement for maximum coverage'
    },
    {
      title: 'Real-time Risk Assessment',
      institution: 'Carnegie Mellon University',
      status: 'Completed',
      funding: '₹3.2M',
      timeline: '2023-2024',
      description: 'Sub-second risk assessment algorithms for mining operations'
    }
  ];

  const currentQuarter = roadmapData?.find(q => q?.quarter === selectedQuarter);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-text-secondary';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'AI/ML': 'bg-purple-100 text-purple-800',
      'Mobile': 'bg-blue-100 text-blue-800',
      'Infrastructure': 'bg-green-100 text-green-800',
      'Analytics': 'bg-orange-100 text-orange-800',
      'Security': 'bg-red-100 text-red-800',
      'Innovation': 'bg-pink-100 text-pink-800',
      'Automation': 'bg-indigo-100 text-indigo-800',
      'Research': 'bg-gray-100 text-gray-800',
      'Partnerships': 'bg-yellow-100 text-yellow-800',
      'Localization': 'bg-teal-100 text-teal-800'
    };
    return colors?.[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg geological-shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">Development Roadmap</h3>
        <p className="text-text-secondary">Strategic development timeline and research initiatives</p>
      </div>
      <div className="space-y-8">
        {/* Quarter Selection */}
        <div>
          <h4 className="font-semibold text-primary mb-4">Development Timeline</h4>
          <div className="flex flex-wrap gap-2 mb-6">
            {roadmapData?.map((quarter) => (
              <button
                key={quarter?.quarter}
                onClick={() => setSelectedQuarter(quarter?.quarter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium industrial-transition ${
                  selectedQuarter === quarter?.quarter
                    ? 'bg-accent text-white'
                    : quarter?.status === 'current' ?'bg-success/10 text-success border border-success/20' :'bg-muted text-text-secondary hover:bg-accent/10'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={quarter?.status === 'current' ? 'Play' : 'Calendar'} 
                    size={14} 
                  />
                  <span>{quarter?.period}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Selected Quarter Details */}
          <div className="bg-muted rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h5 className="font-semibold text-primary flex items-center">
                <Icon name="Target" size={20} className="mr-2" />
                {currentQuarter?.period} Milestones
              </h5>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                currentQuarter?.status === 'current' ?'bg-success/10 text-success' :'bg-accent/10 text-accent'
              }`}>
                {currentQuarter?.status === 'current' ? 'In Progress' : 'Planned'}
              </span>
            </div>
            
            <div className="space-y-4">
              {currentQuarter?.milestones?.map((milestone, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <h6 className="font-medium text-primary">{milestone?.title}</h6>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(milestone?.category)}`}>
                        {milestone?.category}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name="Flag" 
                        size={14} 
                        className={getPriorityColor(milestone?.priority)} 
                      />
                      <span className={`text-xs font-medium ${getPriorityColor(milestone?.priority)}`}>
                        {milestone?.priority?.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-text-secondary mb-3">{milestone?.description}</p>
                  
                  {currentQuarter?.status === 'current' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-text-secondary">Progress</span>
                        <span className="text-xs font-medium text-primary">{milestone?.progress}%</span>
                      </div>
                      <div className="w-full bg-surface rounded-full h-2">
                        <div 
                          className="bg-accent h-2 rounded-full industrial-transition"
                          style={{ width: `${milestone?.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Research Initiatives */}
        <div>
          <h4 className="font-semibold text-primary mb-4">Research & Development Initiatives</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchInitiatives?.map((research, index) => (
              <div key={index} className="bg-surface rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-medium text-primary">{research?.title}</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    research?.status === 'Active' ?'bg-success/10 text-success' 
                      : research?.status === 'Completed' ?'bg-accent/10 text-accent' :'bg-warning/10 text-warning'
                  }`}>
                    {research?.status}
                  </span>
                </div>
                
                <p className="text-sm text-text-secondary mb-3">{research?.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Institution:</span>
                    <span className="font-medium text-primary">{research?.institution}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Funding:</span>
                    <span className="font-medium text-success">{research?.funding}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Timeline:</span>
                    <span className="font-medium text-primary">{research?.timeline}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Releases */}
        <div>
          <h4 className="font-semibold text-primary mb-4">Upcoming Feature Releases</h4>
          <div className="bg-surface rounded-lg p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Brain" size={24} className="text-accent" />
                </div>
                <h5 className="font-medium text-primary mb-1">AI Model v3.0</h5>
                <p className="text-sm text-text-secondary mb-2">Enhanced prediction accuracy</p>
                <span className="text-xs font-medium text-accent">March 2025</span>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Smartphone" size={24} className="text-success" />
                </div>
                <h5 className="font-medium text-primary mb-1">Mobile App</h5>
                <p className="text-sm text-text-secondary mb-2">Native iOS & Android apps</p>
                <span className="text-xs font-medium text-success">April 2025</span>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Zap" size={24} className="text-warning" />
                </div>
                <h5 className="font-medium text-primary mb-1">Edge Computing</h5>
                <p className="text-sm text-text-secondary mb-2">Distributed processing</p>
                <span className="text-xs font-medium text-warning">June 2025</span>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Eye" size={24} className="text-secondary" />
                </div>
                <h5 className="font-medium text-primary mb-1">AR Visualization</h5>
                <p className="text-sm text-text-secondary mb-2">Augmented reality interface</p>
                <span className="text-xs font-medium text-secondary">September 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevelopmentRoadmap;