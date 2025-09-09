import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const DashboardSimulation = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alertLevel, setAlertLevel] = useState('normal');
  const [activeZone, setActiveZone] = useState(0);

  const zones = [
    { id: 1, name: 'Sector A', risk: 'low', value: 15, trend: 'stable' },
    { id: 2, name: 'Sector B', risk: 'medium', value: 45, trend: 'increasing' },
    { id: 3, name: 'Sector C', risk: 'high', value: 78, trend: 'critical' },
    { id: 4, name: 'Sector D', risk: 'low', value: 22, trend: 'decreasing' },
    { id: 5, name: 'Sector E', risk: 'medium', value: 38, trend: 'stable' }
  ];

  const alerts = [
    {
      id: 1,
      type: 'critical',
      message: 'Geological instability detected in Sector C',
      time: '2 minutes ago',
      action: 'Evacuation recommended'
    },
    {
      id: 2,
      type: 'warning',
      message: 'Increased seismic activity in Sector B',
      time: '15 minutes ago',
      action: 'Monitor closely'
    },
    {
      id: 3,
      type: 'info',
      message: 'Routine safety check completed',
      time: '1 hour ago',
      action: 'All systems normal'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const alertTimer = setInterval(() => {
      const levels = ['normal', 'warning', 'critical'];
      setAlertLevel(levels?.[Math.floor(Math.random() * levels?.length)]);
    }, 5000);

    return () => clearInterval(alertTimer);
  }, []);

  useEffect(() => {
    const zoneTimer = setInterval(() => {
      setActiveZone((prev) => (prev + 1) % zones?.length);
    }, 3000);

    return () => clearInterval(zoneTimer);
  }, []);

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'high': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getRiskBg = (risk) => {
    switch (risk) {
      case 'low': return 'bg-green-50 border-green-200';
      case 'medium': return 'bg-yellow-50 border-yellow-200';
      case 'high': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 geological-shadow">
            <Icon name="Monitor" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-secondary">Live Dashboard Preview</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Real-Time Risk Visualization
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Experience how RockGuard AI processes geological data and presents actionable insights through an intuitive dashboard interface.
          </p>
        </div>

        {/* Dashboard Container */}
        <div className="bg-white rounded-3xl p-8 geological-shadow-lg border border-border">
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 pb-6 border-b border-border">
            <div className="flex items-center space-x-4 mb-4 lg:mb-0">
              <div className="w-12 h-12 mining-gradient rounded-xl flex items-center justify-center">
                <Icon name="Shield" size={24} color="white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary">RockGuard AI Dashboard</h3>
                <p className="text-text-secondary">Mining Safety Control Center</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-sm text-text-secondary">Current Time</div>
                <div className="text-lg font-mono font-semibold text-primary">
                  {currentTime?.toLocaleTimeString()}
                </div>
              </div>
              
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                alertLevel === 'critical' ? 'bg-red-50 text-red-700' :
                alertLevel === 'warning'? 'bg-yellow-50 text-yellow-700' : 'bg-green-50 text-green-700'
              }`}>
                <div className={`w-2 h-2 rounded-full animate-pulse ${
                  alertLevel === 'critical' ? 'bg-red-500' :
                  alertLevel === 'warning'? 'bg-yellow-500' : 'bg-green-500'
                }`}></div>
                <span className="text-sm font-medium capitalize">{alertLevel}</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Risk Zones */}
            <div className="lg:col-span-2">
              <h4 className="text-xl font-bold text-primary mb-6">Risk Assessment by Zone</h4>
              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {zones?.map((zone, index) => (
                  <div
                    key={zone?.id}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                      activeZone === index 
                        ? `${getRiskBg(zone?.risk)} geological-shadow-lg transform scale-105`
                        : 'bg-white border-border geological-shadow hover:geological-shadow-lg'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-semibold text-primary">{zone?.name}</h5>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        zone?.risk === 'low' ? 'bg-green-100 text-green-700' :
                        zone?.risk === 'medium'? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {zone?.risk?.toUpperCase()}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-text-secondary">Risk Level</span>
                          <span className={`text-lg font-bold ${getRiskColor(zone?.risk)}`}>
                            {zone?.value}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              zone?.risk === 'low' ? 'bg-green-500' :
                              zone?.risk === 'medium'? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${zone?.value}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <Icon 
                          name={
                            zone?.trend === 'increasing' ? 'TrendingUp' :
                            zone?.trend === 'decreasing' ? 'TrendingDown' :
                            zone?.trend === 'critical'? 'AlertTriangle' : 'Minus'
                          } 
                          size={20} 
                          className={getRiskColor(zone?.risk)} 
                        />
                        <div className="text-xs text-text-secondary mt-1 capitalize">
                          {zone?.trend}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Predictive Timeline */}
              <div className="bg-muted rounded-xl p-6">
                <h5 className="font-semibold text-primary mb-4">72-Hour Risk Prediction</h5>
                <div className="flex items-center space-x-4 overflow-x-auto">
                  {[0, 12, 24, 36, 48, 60, 72]?.map((hour) => (
                    <div key={hour} className="flex-shrink-0 text-center">
                      <div className={`w-4 h-16 rounded-full mb-2 ${
                        hour <= 24 ? 'bg-green-500' :
                        hour <= 48 ? 'bg-yellow-500': 'bg-red-500'
                      }`}></div>
                      <div className="text-xs text-text-secondary">{hour}h</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Alerts Panel */}
            <div>
              <h4 className="text-xl font-bold text-primary mb-6">Recent Alerts</h4>
              
              <div className="space-y-4">
                {alerts?.map((alert) => (
                  <div
                    key={alert?.id}
                    className={`p-4 rounded-xl border-l-4 ${
                      alert?.type === 'critical' ? 'bg-red-50 border-red-500' :
                      alert?.type === 'warning'? 'bg-yellow-50 border-yellow-500' : 'bg-blue-50 border-blue-500'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon 
                        name={
                          alert?.type === 'critical' ? 'AlertTriangle' :
                          alert?.type === 'warning'? 'AlertCircle' : 'Info'
                        } 
                        size={20} 
                        className={
                          alert?.type === 'critical' ? 'text-red-500' :
                          alert?.type === 'warning'? 'text-yellow-500' : 'text-blue-500'
                        } 
                      />
                      <div className="flex-1">
                        <p className="font-medium text-primary text-sm mb-1">
                          {alert?.message}
                        </p>
                        <p className="text-xs text-text-secondary mb-2">
                          {alert?.time}
                        </p>
                        <p className="text-xs font-medium text-accent">
                          {alert?.action}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* System Status */}
              <div className="mt-8 p-6 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="CheckCircle" size={24} className="text-green-500" />
                  <div>
                    <h5 className="font-semibold text-green-700">System Status</h5>
                    <p className="text-sm text-green-600">All systems operational</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">AI Processing</span>
                    <span className="text-green-700 font-medium">99.9%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Sensor Network</span>
                    <span className="text-green-700 font-medium">100%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Alert System</span>
                    <span className="text-green-700 font-medium">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Footer */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <p className="text-text-secondary mb-4 lg:mb-0">
                This is a simulation of the RockGuard AI dashboard with sample data for demonstration purposes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/interactive-dashboard-demo">
                  <button className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center space-x-2 w-full sm:w-auto justify-center">
                    <Icon name="ExternalLink" size={18} />
                    <span>Full Interactive Demo</span>
                  </button>
                </Link>
                
                <Link to="/impact-roi-calculator">
                  <button className="border border-border text-primary px-6 py-3 rounded-xl font-semibold hover:bg-muted transition-colors flex items-center space-x-2 w-full sm:w-auto justify-center">
                    <Icon name="Calculator" size={18} />
                    <span>Calculate ROI</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardSimulation;