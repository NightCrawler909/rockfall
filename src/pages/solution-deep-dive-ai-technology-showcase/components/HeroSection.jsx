import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [selectedParameter, setSelectedParameter] = useState('seismic');
  const [parameterValue, setParameterValue] = useState(3.2);
  const [isSimulating, setIsSimulating] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);

  const geologicalParameters = [
    { id: 'seismic', name: 'Seismic Activity', unit: 'Richter Scale', min: 0, max: 5, step: 0.1, icon: 'Activity' },
    { id: 'pressure', name: 'Ground Pressure', unit: 'MPa', min: 0, max: 100, step: 1, icon: 'Gauge' },
    { id: 'moisture', name: 'Soil Moisture', unit: '%', min: 0, max: 100, step: 1, icon: 'Droplets' },
    { id: 'temperature', name: 'Temperature', unit: '°C', min: -10, max: 50, step: 1, icon: 'Thermometer' }
  ];

  const currentParameter = geologicalParameters?.find(p => p?.id === selectedParameter);

  const handleSimulation = () => {
    setIsSimulating(true);
    
    setTimeout(() => {
      const riskLevel = parameterValue > (currentParameter?.max * 0.7) ? 'high' : 
                       parameterValue > (currentParameter?.max * 0.4) ? 'medium' : 'low';
      
      const predictions = {
        high: {
          risk: 'High Risk',
          probability: '87%',
          timeframe: '2-4 hours',
          action: 'Immediate evacuation recommended',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200'
        },
        medium: {
          risk: 'Medium Risk',
          probability: '45%',
          timeframe: '6-12 hours',
          action: 'Enhanced monitoring required',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200'
        },
        low: {
          risk: 'Low Risk',
          probability: '12%',
          timeframe: '24+ hours',
          action: 'Continue normal operations',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        }
      };

      setPredictionResult(predictions?.[riskLevel]);
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary/95 to-accent overflow-hidden text-white">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-secondary rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-white rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-secondary rounded-full animate-pulse delay-500"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
                </div>
                <span className="text-orange-400 font-semibold text-lg">AI Technology Showcase</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Experience the Power of
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                  Predictive Intelligence
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
                Dive deep into RockGuard AI's sophisticated machine learning algorithms that transform geological data into life-saving predictions. See how our technology processes real-time sensor data to prevent mining disasters before they happen.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="default" 
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo Video
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-slate-400 text-slate-300 hover:bg-slate-800"
                iconName="Download"
                iconPosition="left"
              >
                Technical Specs
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">99.7%</div>
                <div className="text-sm text-slate-400">Prediction Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">2.3s</div>
                <div className="text-sm text-slate-400">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">24/7</div>
                <div className="text-sm text-slate-400">Monitoring</div>
              </div>
            </div>
          </div>

          {/* Interactive Demo */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Interactive AI Prediction</h3>
                <p className="text-slate-300">Adjust geological parameters and see real-time AI analysis</p>
              </div>

              {/* Parameter Selection */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-slate-300">
                  Select Geological Parameter
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {geologicalParameters?.map((param) => (
                    <button
                      key={param?.id}
                      onClick={() => setSelectedParameter(param?.id)}
                      className={`flex items-center space-x-2 p-3 rounded-lg border transition-all ${
                        selectedParameter === param?.id
                          ? 'bg-orange-500 border-orange-400 text-white' :'bg-white/5 border-white/20 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <Icon name={param?.icon} size={16} />
                      <span className="text-sm font-medium">{param?.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Parameter Value */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-300">
                    {currentParameter?.name} ({currentParameter?.unit})
                  </label>
                  <span className="text-lg font-bold text-orange-400">
                    {parameterValue} {currentParameter?.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={currentParameter?.min}
                  max={currentParameter?.max}
                  step={currentParameter?.step}
                  value={parameterValue}
                  onChange={(e) => setParameterValue(parseFloat(e?.target?.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{currentParameter?.min}</span>
                  <span>{currentParameter?.max}</span>
                </div>
              </div>

              {/* Simulate Button */}
              <Button
                variant="default"
                size="lg"
                fullWidth
                loading={isSimulating}
                onClick={handleSimulation}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                iconName="Cpu"
                iconPosition="left"
              >
                {isSimulating ? 'Analyzing...' : 'Run AI Prediction'}
              </Button>

              {/* Prediction Result */}
              {predictionResult && (
                <div className={`p-4 rounded-lg border ${predictionResult?.bgColor} ${predictionResult?.borderColor}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`font-bold text-lg ${predictionResult?.color}`}>
                        {predictionResult?.risk}
                      </span>
                      <span className={`text-sm font-medium ${predictionResult?.color}`}>
                        {predictionResult?.probability} probability
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Icon name="Clock" size={16} className={predictionResult?.color} />
                        <span className={`text-sm ${predictionResult?.color}`}>
                          Estimated timeframe: {predictionResult?.timeframe}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="AlertTriangle" size={16} className={predictionResult?.color} />
                        <span className={`text-sm font-medium ${predictionResult?.color}`}>
                          {predictionResult?.action}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;