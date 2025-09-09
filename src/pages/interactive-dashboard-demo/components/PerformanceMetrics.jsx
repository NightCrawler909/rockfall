import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const PerformanceMetrics = ({ selectedRole }) => {
  const [timeRange, setTimeRange] = useState('24h');
  const [metrics, setMetrics] = useState({});

  const timeRanges = [
    { id: '1h', name: '1 Hour' },
    { id: '24h', name: '24 Hours' },
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' }
  ];

  const mockMetrics = {
    systemHealth: {
      uptime: 99.97,
      responseTime: 0.23,
      accuracy: 94.8,
      coverage: 98.5
    },
    predictions: {
      total: 1247,
      accurate: 1182,
      falsePositives: 45,
      falseNegatives: 20
    },
    alerts: {
      critical: 3,
      high: 12,
      medium: 28,
      low: 45
    },
    integration: {
      sensors: { active: 247, total: 250, percentage: 98.8 },
      systems: { active: 12, total: 15, percentage: 80.0 },
      personnel: { tracked: 156, total: 160, percentage: 97.5 }
    }
  };

  const predictionData = [
    { name: 'Mon', accurate: 45, false: 3 },
    { name: 'Tue', accurate: 52, false: 2 },
    { name: 'Wed', accurate: 48, false: 4 },
    { name: 'Thu', accurate: 61, false: 1 },
    { name: 'Fri', accurate: 55, false: 3 },
    { name: 'Sat', accurate: 38, false: 2 },
    { name: 'Sun', accurate: 42, false: 1 }
  ];

  const alertDistribution = [
    { name: 'Critical', value: mockMetrics?.alerts?.critical, color: '#EF4444' },
    { name: 'High', value: mockMetrics?.alerts?.high, color: '#F59E0B' },
    { name: 'Medium', value: mockMetrics?.alerts?.medium, color: '#F77F00' },
    { name: 'Low', value: mockMetrics?.alerts?.low, color: '#10B981' }
  ];

  useEffect(() => {
    setMetrics(mockMetrics);
  }, [timeRange]);

  const getHealthColor = (value) => {
    if (value >= 95) return 'text-success';
    if (value >= 85) return 'text-warning';
    return 'text-error';
  };

  const getHealthBgColor = (value) => {
    if (value >= 95) return 'bg-success/10';
    if (value >= 85) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card rounded-xl border border-border geological-shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Icon name="BarChart3" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary">Performance Metrics</h3>
              <p className="text-sm text-text-secondary">System performance and accuracy analytics</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {timeRanges?.map((range) => (
              <button
                key={range?.id}
                onClick={() => setTimeRange(range?.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium industrial-transition ${
                  timeRange === range?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-text-secondary hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {range?.name}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${getHealthBgColor(metrics?.systemHealth?.uptime)}`}>
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Activity" size={16} className={getHealthColor(metrics?.systemHealth?.uptime)} />
              <span className="text-sm font-medium text-primary">System Uptime</span>
            </div>
            <div className={`text-2xl font-bold ${getHealthColor(metrics?.systemHealth?.uptime)}`}>
              {metrics?.systemHealth?.uptime}%
            </div>
          </div>

          <div className={`p-4 rounded-lg ${getHealthBgColor(metrics?.systemHealth?.accuracy)}`}>
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} className={getHealthColor(metrics?.systemHealth?.accuracy)} />
              <span className="text-sm font-medium text-primary">Prediction Accuracy</span>
            </div>
            <div className={`text-2xl font-bold ${getHealthColor(metrics?.systemHealth?.accuracy)}`}>
              {metrics?.systemHealth?.accuracy}%
            </div>
          </div>

          <div className="p-4 rounded-lg bg-accent/10">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Zap" size={16} className="text-accent" />
              <span className="text-sm font-medium text-primary">Response Time</span>
            </div>
            <div className="text-2xl font-bold text-accent">
              {metrics?.systemHealth?.responseTime}s
            </div>
          </div>

          <div className={`p-4 rounded-lg ${getHealthBgColor(metrics?.systemHealth?.coverage)}`}>
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Shield" size={16} className={getHealthColor(metrics?.systemHealth?.coverage)} />
              <span className="text-sm font-medium text-primary">Area Coverage</span>
            </div>
            <div className={`text-2xl font-bold ${getHealthColor(metrics?.systemHealth?.coverage)}`}>
              {metrics?.systemHealth?.coverage}%
            </div>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Prediction Accuracy Chart */}
        <div className="bg-card rounded-xl border border-border geological-shadow p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="TrendingUp" size={20} className="text-success" />
            <div>
              <h4 className="font-semibold text-primary">Prediction Accuracy Trends</h4>
              <p className="text-sm text-text-secondary">Daily accuracy vs false predictions</p>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <Bar dataKey="accurate" fill="#10B981" name="Accurate" />
                <Bar dataKey="false" fill="#EF4444" name="False" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="text-center">
              <div className="text-lg font-bold text-success">{metrics?.predictions?.accurate}</div>
              <div className="text-sm text-text-secondary">Accurate Predictions</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-warning">{metrics?.predictions?.falsePositives}</div>
              <div className="text-sm text-text-secondary">False Positives</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-error">{metrics?.predictions?.falseNegatives}</div>
              <div className="text-sm text-text-secondary">False Negatives</div>
            </div>
          </div>
        </div>

        {/* Alert Distribution */}
        <div className="bg-card rounded-xl border border-border geological-shadow p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="Bell" size={20} className="text-warning" />
            <div>
              <h4 className="font-semibold text-primary">Alert Distribution</h4>
              <p className="text-sm text-text-secondary">Breakdown by severity level</p>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={alertDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {alertDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {alertDistribution?.map((item) => (
              <div key={item?.name} className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: item?.color }}
                />
                <div className="flex-1">
                  <div className="text-sm font-medium text-primary">{item?.name}</div>
                  <div className="text-lg font-bold" style={{ color: item?.color }}>
                    {item?.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Integration Status */}
      <div className="bg-card rounded-xl border border-border geological-shadow p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Icon name="Layers" size={20} className="text-primary" />
          <div>
            <h4 className="font-semibold text-primary">System Integration Status</h4>
            <p className="text-sm text-text-secondary">Connected systems and data sources</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-primary">Sensor Network</span>
              <span className="text-sm text-text-secondary">
                {metrics?.integration?.sensors?.active}/{metrics?.integration?.sensors?.total}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-success h-2 rounded-full industrial-transition"
                style={{ width: `${metrics?.integration?.sensors?.percentage}%` }}
              />
            </div>
            <div className="text-sm text-success font-medium">
              {metrics?.integration?.sensors?.percentage}% Connected
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-primary">External Systems</span>
              <span className="text-sm text-text-secondary">
                {metrics?.integration?.systems?.active}/{metrics?.integration?.systems?.total}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-warning h-2 rounded-full industrial-transition"
                style={{ width: `${metrics?.integration?.systems?.percentage}%` }}
              />
            </div>
            <div className="text-sm text-warning font-medium">
              {metrics?.integration?.systems?.percentage}% Connected
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-primary">Personnel Tracking</span>
              <span className="text-sm text-text-secondary">
                {metrics?.integration?.personnel?.tracked}/{metrics?.integration?.personnel?.total}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-success h-2 rounded-full industrial-transition"
                style={{ width: `${metrics?.integration?.personnel?.percentage}%` }}
              />
            </div>
            <div className="text-sm text-success font-medium">
              {metrics?.integration?.personnel?.percentage}% Tracked
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;