import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const TechnicalAchievements = () => {
  const [activeTab, setActiveTab] = useState('algorithms');

  const accuracyData = [
    { phase: 'Initial', accuracy: 72, benchmark: 65 },
    { phase: 'Optimization', accuracy: 85, benchmark: 70 },
    { phase: 'Validation', accuracy: 92, benchmark: 75 },
    { phase: 'Final', accuracy: 95, benchmark: 80 }
  ];

  const performanceData = [
    { metric: 'Response Time', value: 150, unit: 'ms', target: 200 },
    { metric: 'Throughput', value: 1000, unit: 'req/s', target: 800 },
    { metric: 'Memory Usage', value: 2.1, unit: 'GB', target: 3.0 },
    { metric: 'CPU Usage', value: 45, unit: '%', target: 60 }
  ];

  const datasetComposition = [
    { name: 'Geological Surveys', value: 35, color: '#0D1B2A' },
    { name: 'Sensor Data', value: 25, color: '#4A90E2' },
    { name: 'Historical Incidents', value: 20, color: '#F77F00' },
    { name: 'Environmental Data', value: 12, color: '#10B981' },
    { name: 'Equipment Logs', value: 8, color: '#EF4444' }
  ];

  const algorithmFeatures = [
    {
      name: "Predictive Risk Assessment",
      description: "Advanced machine learning model that analyzes geological patterns to predict potential hazards up to 72 hours in advance.",
      accuracy: "95%",
      icon: "TrendingUp",
      technologies: ["Random Forest", "Neural Networks", "Time Series Analysis"],
      metrics: {
        precision: 94,
        recall: 96,
        f1Score: 95
      }
    },
    {
      name: "Real-time Anomaly Detection",
      description: "Continuous monitoring system that identifies unusual patterns in sensor data and environmental conditions.",
      accuracy: "92%",
      icon: "AlertTriangle",
      technologies: ["Isolation Forest", "LSTM", "Statistical Process Control"],
      metrics: {
        precision: 91,
        recall: 93,
        f1Score: 92
      }
    },
    {
      name: "Multi-source Data Fusion",
      description: "Intelligent data integration system that combines geological, environmental, and operational data for comprehensive analysis.",
      accuracy: "89%",
      icon: "Database",
      technologies: ["Kalman Filters", "Bayesian Networks", "Ensemble Methods"],
      metrics: {
        precision: 88,
        recall: 90,
        f1Score: 89
      }
    }
  ];

  const developmentMilestones = [
    {
      milestone: "Data Collection & Preprocessing",
      completion: 100,
      description: "Gathered and cleaned 50TB of geological and mining data",
      duration: "3 weeks"
    },
    {
      milestone: "Algorithm Development",
      completion: 100,
      description: "Built and optimized core prediction algorithms",
      duration: "4 weeks"
    },
    {
      milestone: "Model Training & Validation",
      completion: 100,
      description: "Trained models and achieved 95% accuracy benchmark",
      duration: "2 weeks"
    },
    {
      milestone: "System Integration",
      completion: 100,
      description: "Integrated all components into unified platform",
      duration: "1 week"
    },
    {
      milestone: "Performance Optimization",
      completion: 100,
      description: "Optimized for real-time processing and scalability",
      duration: "1 week"
    }
  ];

  const tabs = [
    { id: 'algorithms', label: 'AI Algorithms', icon: 'Brain' },
    { id: 'performance', label: 'Performance', icon: 'Zap' },
    { id: 'datasets', label: 'Datasets', icon: 'Database' },
    { id: 'milestones', label: 'Milestones', icon: 'Target' }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Cpu" size={16} className="text-success" />
            <span className="text-sm font-medium text-success">Technical Excellence</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Breakthrough Technical Achievements
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover the cutting-edge AI algorithms, performance optimizations, and technical innovations that power RockGuard AI's industry-leading prediction capabilities.
          </p>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-card rounded-xl p-6 text-center geological-shadow">
            <div className="text-3xl font-bold text-success mb-2">95%</div>
            <div className="text-sm text-text-secondary">Prediction Accuracy</div>
          </div>
          <div className="bg-card rounded-xl p-6 text-center geological-shadow">
            <div className="text-3xl font-bold text-accent mb-2">150ms</div>
            <div className="text-sm text-text-secondary">Response Time</div>
          </div>
          <div className="bg-card rounded-xl p-6 text-center geological-shadow">
            <div className="text-3xl font-bold text-secondary mb-2">50TB</div>
            <div className="text-sm text-text-secondary">Training Data</div>
          </div>
          <div className="bg-card rounded-xl p-6 text-center geological-shadow">
            <div className="text-3xl font-bold text-primary mb-2">72hrs</div>
            <div className="text-sm text-text-secondary">Prediction Window</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium industrial-transition ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-text-secondary hover:text-primary hover:bg-muted'
              }`}
            >
              <Icon name={tab?.icon} size={18} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-card rounded-2xl p-8 geological-shadow">
          {/* AI Algorithms Tab */}
          {activeTab === 'algorithms' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-primary mb-6">Core AI Algorithms</h3>
              
              {algorithmFeatures?.map((algorithm, index) => (
                <div key={index} className="border border-border rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Icon name={algorithm?.icon} size={24} className="text-accent" />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-primary">{algorithm?.name}</h4>
                        <p className="text-text-secondary">{algorithm?.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-success">{algorithm?.accuracy}</div>
                      <div className="text-sm text-text-secondary">Accuracy</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Technologies */}
                    <div>
                      <h5 className="text-sm font-semibold text-primary mb-3">Technologies Used</h5>
                      <div className="flex flex-wrap gap-2">
                        {algorithm?.technologies?.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Performance Metrics */}
                    <div>
                      <h5 className="text-sm font-semibold text-primary mb-3">Performance Metrics</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-text-secondary">Precision</span>
                          <span className="text-sm font-medium">{algorithm?.metrics?.precision}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-text-secondary">Recall</span>
                          <span className="text-sm font-medium">{algorithm?.metrics?.recall}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-text-secondary">F1-Score</span>
                          <span className="text-sm font-medium">{algorithm?.metrics?.f1Score}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Performance Tab */}
          {activeTab === 'performance' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-primary mb-6">Performance Metrics</h3>
              
              {/* Accuracy Evolution Chart */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-primary mb-4">Accuracy Evolution</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={accuracyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="phase" />
                      <YAxis domain={[60, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="accuracy" stroke="#10B981" strokeWidth={3} />
                      <Line type="monotone" dataKey="benchmark" stroke="#6B7280" strokeWidth={2} strokeDasharray="5 5" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Performance Metrics Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {performanceData?.map((metric, index) => (
                  <div key={index} className="border border-border rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-lg font-semibold text-primary">{metric?.metric}</h4>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-accent">
                          {metric?.value}{metric?.unit}
                        </div>
                        <div className="text-sm text-text-secondary">
                          Target: {metric?.target}{metric?.unit}
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div 
                        className="bg-success h-2 rounded-full" 
                        style={{width: `${Math.min((metric?.value / metric?.target) * 100, 100)}%`}}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Datasets Tab */}
          {activeTab === 'datasets' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-primary mb-6">Training Datasets</h3>
              
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Dataset Composition Chart */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-4">Dataset Composition</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={datasetComposition}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({name, value}) => `${name}: ${value}%`}
                        >
                          {datasetComposition?.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry?.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Dataset Details */}
                <div>
                  <h4 className="text-lg font-semibold text-primary mb-4">Dataset Details</h4>
                  <div className="space-y-4">
                    {datasetComposition?.map((dataset, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{backgroundColor: dataset?.color}}
                          ></div>
                          <span className="font-medium text-primary">{dataset?.name}</span>
                        </div>
                        <span className="text-text-secondary">{dataset?.value}%</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-muted rounded-lg">
                    <h5 className="font-semibold text-primary mb-2">Total Dataset Size</h5>
                    <div className="text-3xl font-bold text-accent mb-1">50 TB</div>
                    <div className="text-sm text-text-secondary">
                      Comprising over 2.5 million data points from 150+ mining sites
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Milestones Tab */}
          {activeTab === 'milestones' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-primary mb-6">Development Milestones</h3>
              
              <div className="space-y-6">
                {developmentMilestones?.map((milestone, index) => (
                  <div key={index} className="border border-border rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-primary mb-2">{milestone?.milestone}</h4>
                        <p className="text-text-secondary">{milestone?.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-success">{milestone?.completion}%</div>
                        <div className="text-sm text-text-secondary">{milestone?.duration}</div>
                      </div>
                    </div>
                    
                    <div className="w-full bg-border rounded-full h-3">
                      <div 
                        className="bg-success h-3 rounded-full industrial-transition" 
                        style={{width: `${milestone?.completion}%`}}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-muted rounded-xl p-6 text-center">
                <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-primary mb-2">All Milestones Completed</h4>
                <p className="text-text-secondary">
                  Successfully delivered all technical objectives within the hackathon timeline, demonstrating exceptional project management and execution capabilities.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TechnicalAchievements;