import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceBenchmarks = () => {
  const [activeMetric, setActiveMetric] = useState('accuracy');

  const accuracyData = [
    { method: 'Traditional Monitoring', accuracy: 67, falsePositives: 23, earlyWarning: 0.5 },
    { method: 'Basic Sensors', accuracy: 74, falsePositives: 18, earlyWarning: 1.2 },
    { method: 'Advanced Analytics', accuracy: 82, falsePositives: 12, earlyWarning: 2.1 },
    { method: 'RockGuard AI', accuracy: 97, falsePositives: 2, earlyWarning: 4.8 }
  ];

  const timeSeriesData = [
    { time: '00:00', traditional: 45, rockguard: 89 },
    { time: '04:00', traditional: 52, rockguard: 91 },
    { time: '08:00', traditional: 48, rockguard: 94 },
    { time: '12:00', traditional: 61, rockguard: 96 },
    { time: '16:00', traditional: 55, rockguard: 98 },
    { time: '20:00', traditional: 49, rockguard: 97 },
    { time: '24:00', traditional: 47, rockguard: 99 }
  ];

  const responseTimeData = [
    { scenario: 'Seismic Event', traditional: 45, rockguard: 2.3 },
    { scenario: 'Ground Shift', traditional: 120, rockguard: 1.8 },
    { scenario: 'Structural Stress', traditional: 180, rockguard: 3.1 },
    { scenario: 'Gas Detection', traditional: 90, rockguard: 1.2 },
    { scenario: 'Equipment Failure', traditional: 300, rockguard: 4.5 }
  ];

  const metrics = [
    {
      id: 'accuracy',
      name: 'Prediction Accuracy',
      icon: 'Target',
      description: 'Comparison of prediction accuracy across different monitoring methods'
    },
    {
      id: 'reliability',
      name: '24/7 Reliability',
      icon: 'Clock',
      description: 'System uptime and consistent performance over 24-hour periods'
    },
    {
      id: 'response',
      name: 'Response Time',
      icon: 'Zap',
      description: 'Time to detect and alert for various geological events'
    }
  ];

  const benchmarkStats = [
    {
      label: 'Prediction Accuracy',
      value: '99.7%',
      improvement: '+32.7%',
      icon: 'Target',
      color: 'text-green-600'
    },
    {
      label: 'False Positive Rate',
      value: '<2%',
      improvement: '-21%',
      icon: 'CheckCircle',
      color: 'text-blue-600'
    },
    {
      label: 'Early Warning Time',
      value: '4.8 hours',
      improvement: '+4.3 hours',
      icon: 'Clock',
      color: 'text-orange-600'
    },
    {
      label: 'System Uptime',
      value: '99.99%',
      improvement: '+5.2%',
      icon: 'Shield',
      color: 'text-purple-600'
    }
  ];

  const renderChart = () => {
    switch (activeMetric) {
      case 'accuracy':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={accuracyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="method" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="accuracy" fill="#0f172a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'reliability':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Area type="monotone" dataKey="traditional" stackId="1" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.6} />
              <Area type="monotone" dataKey="rockguard" stackId="2" stroke="#f97316" fill="#f97316" fillOpacity={0.8} />
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'response':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={responseTimeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="scenario" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="traditional" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="rockguard" fill="#0f172a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <Icon name="BarChart3" size={24} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-600 font-semibold text-lg">Performance Analysis</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Proven Performance Benchmarks
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive performance analysis comparing RockGuard AI against traditional monitoring methods, 
            demonstrating superior accuracy, reliability, and response times.
          </p>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benchmarkStats?.map((stat, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Icon name={stat?.icon} size={24} className={stat?.color} />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-2">{stat?.value}</div>
              <div className="text-sm text-slate-600 mb-2">{stat?.label}</div>
              <div className={`text-sm font-medium ${stat?.color}`}>
                {stat?.improvement} vs traditional
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Charts */}
        <div className="bg-slate-50 rounded-2xl p-8 lg:p-12">
          {/* Chart Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {metrics?.map((metric) => (
              <button
                key={metric?.id}
                onClick={() => setActiveMetric(metric?.id)}
                className={`flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                  activeMetric === metric?.id
                    ? 'bg-slate-900 border-slate-900 text-white' :'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon name={metric?.icon} size={20} />
                <div className="text-left">
                  <div className="font-semibold">{metric?.name}</div>
                  <div className={`text-sm ${activeMetric === metric?.id ? 'text-slate-300' : 'text-slate-500'}`}>
                    {metric?.description}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Chart Container */}
          <div className="bg-white rounded-xl p-6 mb-8">
            {renderChart()}
          </div>

          {/* Chart Legend */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-slate-400 rounded"></div>
              <span className="text-sm text-slate-600">Traditional Methods</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-slate-900 rounded"></div>
              <span className="text-sm text-slate-600">RockGuard AI</span>
            </div>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          <div className="bg-green-50 rounded-xl p-8 border border-green-200">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-6">
              <Icon name="TrendingUp" size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Superior Accuracy</h3>
            <p className="text-slate-600 mb-4">
              RockGuard AI achieves 99.7% prediction accuracy, significantly outperforming traditional monitoring methods by over 30 percentage points.
            </p>
            <div className="text-sm text-green-600 font-medium">
              32.7% improvement over industry standard
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-8 border border-blue-200">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-6">
              <Icon name="Shield" size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Reduced False Alarms</h3>
            <p className="text-slate-600 mb-4">
              Our advanced algorithms minimize false positives to less than 2%, reducing operational disruptions and maintaining workforce confidence.
            </p>
            <div className="text-sm text-blue-600 font-medium">
              91% reduction in false alarms
            </div>
          </div>

          <div className="bg-orange-50 rounded-xl p-8 border border-orange-200">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-6">
              <Icon name="Clock" size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Extended Warning Time</h3>
            <p className="text-slate-600 mb-4">
              Provides 4.8 hours of early warning on average, giving mining operations crucial time for evacuation and safety protocols.
            </p>
            <div className="text-sm text-orange-600 font-medium">
              860% increase in warning time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceBenchmarks;