import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ArchitectureDiagram = () => {
  const [selectedLayer, setSelectedLayer] = useState('sensors');

  const architectureLayers = [
    {
      id: 'sensors',
      name: 'Geological Sensors',
      description: 'IoT sensors collecting real-time geological data',
      color: 'bg-blue-500',
      position: 'bottom-4',
      details: [
        'Seismic activity monitors',
        'Ground stability sensors',
        'Atmospheric pressure detectors',
        'Temperature and humidity sensors'
      ]
    },
    {
      id: 'edge',
      name: 'Edge Computing',
      description: 'Local processing units for immediate analysis',
      color: 'bg-green-500',
      position: 'bottom-20',
      details: [
        'Real-time data preprocessing',
        'Local anomaly detection',
        'Emergency response triggers',
        'Offline capability maintenance'
      ]
    },
    {
      id: 'cloud',
      name: 'Cloud AI Processing',
      description: 'Advanced machine learning and predictive analytics',
      color: 'bg-purple-500',
      position: 'bottom-36',
      details: [
        'Deep learning model execution',
        'Pattern recognition algorithms',
        'Predictive risk assessment',
        'Historical data analysis'
      ]
    },
    {
      id: 'interface',
      name: 'User Interfaces',
      description: 'Dashboard and mobile applications for monitoring',
      color: 'bg-orange-500',
      position: 'bottom-52',
      details: [
        'Real-time monitoring dashboards',
        'Mobile alert applications',
        'Management reporting tools',
        'Emergency response interfaces'
      ]
    }
  ];

  return (
    <div className="bg-white rounded-lg geological-shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">System Architecture Overview</h3>
        <p className="text-text-secondary">Interactive diagram showing data flow from sensors to user interfaces</p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Architecture Diagram */}
        <div className="relative">
          <div className="bg-muted rounded-lg p-6 h-80 relative overflow-hidden">
            {/* Data Flow Arrows */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full relative">
                {/* Vertical Flow Line */}
                <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-accent transform -translate-x-0.5"></div>
                
                {/* Flow Arrows */}
                <div className="absolute left-1/2 top-12 transform -translate-x-1/2">
                  <Icon name="ArrowUp" size={16} className="text-accent" />
                </div>
                <div className="absolute left-1/2 top-28 transform -translate-x-1/2">
                  <Icon name="ArrowUp" size={16} className="text-accent" />
                </div>
                <div className="absolute left-1/2 top-44 transform -translate-x-1/2">
                  <Icon name="ArrowUp" size={16} className="text-accent" />
                </div>
              </div>
            </div>

            {/* Architecture Layers */}
            {architectureLayers?.map((layer) => (
              <div
                key={layer?.id}
                className={`absolute left-4 right-4 ${layer?.position} cursor-pointer industrial-transition`}
                onClick={() => setSelectedLayer(layer?.id)}
              >
                <div className={`${layer?.color} ${
                  selectedLayer === layer?.id ? 'opacity-100 scale-105' : 'opacity-80 hover:opacity-90'
                } rounded-lg p-3 text-white industrial-transition`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{layer?.name}</h4>
                      <p className="text-xs opacity-90">{layer?.description}</p>
                    </div>
                    <Icon 
                      name={selectedLayer === layer?.id ? "ChevronDown" : "ChevronRight"} 
                      size={16} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Layer Details */}
        <div className="space-y-4">
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-3">
              {architectureLayers?.find(l => l?.id === selectedLayer)?.name} Details
            </h4>
            <ul className="space-y-2">
              {architectureLayers?.find(l => l?.id === selectedLayer)?.details?.map((detail, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                  <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specifications */}
          <div className="bg-surface rounded-lg p-4">
            <h4 className="font-semibold text-primary mb-3 flex items-center">
              <Icon name="Settings" size={16} className="mr-2" />
              Technical Specs
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Processing Latency:</span>
                <div className="font-medium text-primary">&lt; 100ms</div>
              </div>
              <div>
                <span className="text-text-secondary">Accuracy Rate:</span>
                <div className="font-medium text-success">99.7%</div>
              </div>
              <div>
                <span className="text-text-secondary">Uptime SLA:</span>
                <div className="font-medium text-primary">99.9%</div>
              </div>
              <div>
                <span className="text-text-secondary">Data Retention:</span>
                <div className="font-medium text-primary">5 Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;