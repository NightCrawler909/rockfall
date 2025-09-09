import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const MLModelSpecs = () => {
  const [activeModel, setActiveModel] = useState('prediction');

  const mlModels = [
    {
      id: 'prediction',
      name: 'Geological Risk Prediction',
      algorithm: 'Deep Neural Network',
      accuracy: '99.7%',
      trainingData: '2.5M samples',
      features: [
        'Seismic pattern recognition',
        'Ground stability analysis',
        'Historical incident correlation',
        'Environmental factor integration'
      ],
      performance: {
        precision: '98.9%',
        recall: '99.2%',
        f1Score: '99.0%',
        processingTime: '< 50ms'
      }
    },
    {
      id: 'anomaly',
      name: 'Anomaly Detection',
      algorithm: 'Isolation Forest + LSTM',
      accuracy: '97.8%',
      trainingData: '1.8M samples',
      features: [
        'Real-time sensor monitoring',
        'Deviation pattern detection',
        'Multi-variate analysis',
        'Threshold optimization'
      ],
      performance: {
        precision: '96.5%',
        recall: '98.1%',
        f1Score: '97.3%',
        processingTime: '< 25ms'
      }
    },
    {
      id: 'classification',
      name: 'Risk Classification',
      algorithm: 'Random Forest Ensemble',
      accuracy: '98.4%',
      trainingData: '3.1M samples',
      features: [
        'Multi-class risk categorization',
        'Severity level assessment',
        'Impact zone mapping',
        'Response priority ranking'
      ],
      performance: {
        precision: '97.8%',
        recall: '98.9%',
        f1Score: '98.3%',
        processingTime: '< 75ms'
      }
    }
  ];

  const currentModel = mlModels?.find(model => model?.id === activeModel);

  return (
    <div className="bg-white rounded-lg geological-shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">Machine Learning Model Specifications</h3>
        <p className="text-text-secondary">Advanced AI models powering predictive safety analytics</p>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Model Selection */}
        <div className="space-y-3">
          {mlModels?.map((model) => (
            <button
              key={model?.id}
              onClick={() => setActiveModel(model?.id)}
              className={`w-full text-left p-4 rounded-lg border industrial-transition ${
                activeModel === model?.id
                  ? 'border-accent bg-accent/5 text-primary' :'border-border hover:border-accent/50 text-text-secondary hover:text-primary'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{model?.name}</h4>
                <Icon 
                  name={activeModel === model?.id ? "ChevronDown" : "ChevronRight"} 
                  size={16} 
                />
              </div>
              <div className="text-sm opacity-80">
                <div>{model?.algorithm}</div>
                <div className="text-success font-medium">{model?.accuracy} accuracy</div>
              </div>
            </button>
          ))}
        </div>

        {/* Model Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overview */}
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-3 flex items-center">
              <Icon name="Brain" size={16} className="mr-2" />
              {currentModel?.name}
            </h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="text-sm text-text-secondary">Algorithm:</span>
                <div className="font-medium text-primary">{currentModel?.algorithm}</div>
              </div>
              <div>
                <span className="text-sm text-text-secondary">Training Data:</span>
                <div className="font-medium text-primary">{currentModel?.trainingData}</div>
              </div>
            </div>
            
            <div className="mb-4">
              <span className="text-sm text-text-secondary mb-2 block">Key Features:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentModel?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <Icon name="Zap" size={14} className="text-accent" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-surface rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-3 flex items-center">
              <Icon name="BarChart3" size={16} className="mr-2" />
              Performance Metrics
            </h4>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-success">{currentModel?.performance?.precision}</div>
                <div className="text-sm text-text-secondary">Precision</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-accent">{currentModel?.performance?.recall}</div>
                <div className="text-sm text-text-secondary">Recall</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-primary">{currentModel?.performance?.f1Score}</div>
                <div className="text-sm text-text-secondary">F1 Score</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-secondary">{currentModel?.performance?.processingTime}</div>
                <div className="text-sm text-text-secondary">Processing</div>
              </div>
            </div>
          </div>

          {/* Training Process */}
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-3 flex items-center">
              <Icon name="TrendingUp" size={16} className="mr-2" />
              Continuous Learning
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="Database" size={16} className="text-accent" />
                  <span className="text-sm">Data Collection</span>
                </div>
                <span className="text-sm font-medium text-success">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="RefreshCw" size={16} className="text-accent" />
                  <span className="text-sm">Model Retraining</span>
                </div>
                <span className="text-sm font-medium text-primary">Weekly</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm">Validation Testing</span>
                </div>
                <span className="text-sm font-medium text-success">Automated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MLModelSpecs;