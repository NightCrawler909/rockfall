import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const GeologicalRiskMap = ({ selectedSite, onRiskAreaClick }) => {
  const [activeLayer, setActiveLayer] = useState('risk');
  const [animationFrame, setAnimationFrame] = useState(0);

  const riskAreas = [
    {
      id: 'zone-a',
      name: 'Tunnel Section A-7',
      level: 'high',
      x: 25,
      y: 30,
      size: 12,
      prediction: 'Potential rockfall detected',
      confidence: 94,
      timeToEvent: '2-4 hours'
    },
    {
      id: 'zone-b',
      name: 'Excavation Site B-12',
      level: 'medium',
      x: 60,
      y: 45,
      size: 8,
      prediction: 'Ground instability indicators',
      confidence: 78,
      timeToEvent: '8-12 hours'
    },
    {
      id: 'zone-c',
      name: 'Support Pillar C-3',
      level: 'low',
      x: 45,
      y: 70,
      size: 6,
      prediction: 'Minor stress concentration',
      confidence: 65,
      timeToEvent: '24+ hours'
    },
    {
      id: 'zone-d',
      name: 'Main Shaft D-1',
      level: 'critical',
      x: 75,
      y: 25,
      size: 15,
      prediction: 'Immediate structural concern',
      confidence: 97,
      timeToEvent: '< 1 hour'
    }
  ];

  const layers = [
    { id: 'risk', name: 'Risk Assessment', icon: 'AlertTriangle' },
    { id: 'sensors', name: 'Sensor Network', icon: 'Radio' },
    { id: 'geological', name: 'Geological Survey', icon: 'Mountain' },
    { id: 'equipment', name: 'Equipment Status', icon: 'Truck' }
  ];

  const getRiskColor = (level) => {
    switch (level) {
      case 'critical': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'medium': return '#F77F00';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 60);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card rounded-xl border border-border geological-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Icon name="Map" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary">Geological Risk Map</h3>
              <p className="text-sm text-text-secondary">{selectedSite} - Live Monitoring</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-sm text-success">
              <div className="w-2 h-2 bg-success rounded-full predictive-pulse" />
              <span>Live</span>
            </div>
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {layers?.map((layer) => (
            <button
              key={layer?.id}
              onClick={() => setActiveLayer(layer?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium industrial-transition ${
                activeLayer === layer?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              <Icon name={layer?.icon} size={14} />
              <span>{layer?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: '400px' }}>
          {/* Mine Layout Background */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E7EB" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* Mine Tunnels */}
            <path
              d="M 50 50 L 300 50 L 300 150 L 450 150 L 450 250 L 200 250 L 200 350 L 400 350"
              fill="none"
              stroke="#6B7280"
              strokeWidth="8"
              strokeLinecap="round"
            />
            
            {/* Equipment Locations */}
            <circle cx="100" cy="50" r="4" fill="#4A90E2" />
            <circle cx="250" cy="150" r="4" fill="#4A90E2" />
            <circle cx="350" cy="250" r="4" fill="#4A90E2" />
          </svg>

          {/* Risk Areas */}
          {riskAreas?.map((area) => (
            <div
              key={area?.id}
              className="absolute cursor-pointer group"
              style={{
                left: `${area?.x}%`,
                top: `${area?.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => onRiskAreaClick(area)}
            >
              <div
                className="rounded-full flex items-center justify-center industrial-transition group-hover:scale-110"
                style={{
                  width: `${area?.size * 4}px`,
                  height: `${area?.size * 4}px`,
                  backgroundColor: getRiskColor(area?.level),
                  opacity: 0.8 + Math.sin(animationFrame * 0.2) * 0.2
                }}
              >
                <Icon 
                  name="AlertTriangle" 
                  size={area?.size * 2} 
                  color="white" 
                  strokeWidth={2}
                />
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 industrial-transition pointer-events-none">
                <div className="bg-popover border border-border rounded-lg p-3 geological-shadow-lg min-w-48">
                  <div className="text-sm font-semibold text-primary mb-1">{area?.name}</div>
                  <div className="text-xs text-text-secondary mb-2">{area?.prediction}</div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">Confidence:</span>
                    <span className="font-medium text-primary">{area?.confidence}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">ETA:</span>
                    <span className="font-medium text-primary">{area?.timeToEvent}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-popover border border-border rounded-lg p-3">
            <div className="text-sm font-semibold text-primary mb-2">Risk Levels</div>
            <div className="space-y-1">
              {[
                { level: 'critical', label: 'Critical', color: '#EF4444' },
                { level: 'high', label: 'High', color: '#F59E0B' },
                { level: 'medium', label: 'Medium', color: '#F77F00' },
                { level: 'low', label: 'Low', color: '#10B981' }
              ]?.map((item) => (
                <div key={item?.level} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item?.color }}
                  />
                  <span className="text-xs text-text-secondary">{item?.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coordinates */}
          <div className="absolute top-4 right-4 bg-popover border border-border rounded-lg p-2">
            <div className="text-xs text-text-secondary">
              Coordinates: 34.0522°N, 118.2437°W
            </div>
            <div className="text-xs text-text-secondary">
              Depth: 450m below surface
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeologicalRiskMap;