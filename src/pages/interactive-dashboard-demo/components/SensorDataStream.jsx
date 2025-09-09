import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const SensorDataStream = ({ selectedRole }) => {
  const [sensorData, setSensorData] = useState([]);
  const [selectedSensor, setSelectedSensor] = useState('seismic');

  const sensors = [
    {
      id: 'seismic',
      name: 'Seismic Activity',
      unit: 'mm/s',
      icon: 'Activity',
      color: '#EF4444',
      threshold: 5.0,
      current: 3.2,
      status: 'normal'
    },
    {
      id: 'pressure',
      name: 'Ground Pressure',
      unit: 'MPa',
      icon: 'Gauge',
      color: '#F59E0B',
      threshold: 15.0,
      current: 12.8,
      status: 'warning'
    },
    {
      id: 'temperature',
      name: 'Temperature',
      unit: '°C',
      icon: 'Thermometer',
      color: '#10B981',
      threshold: 45.0,
      current: 28.5,
      status: 'normal'
    },
    {
      id: 'humidity',
      name: 'Humidity',
      unit: '%',
      icon: 'Droplets',
      color: '#4A90E2',
      threshold: 80.0,
      current: 65.2,
      status: 'normal'
    },
    {
      id: 'gas',
      name: 'Gas Levels',
      unit: 'ppm',
      icon: 'Wind',
      color: '#8B5CF6',
      threshold: 100.0,
      current: 45.7,
      status: 'normal'
    },
    {
      id: 'vibration',
      name: 'Structural Vibration',
      unit: 'Hz',
      icon: 'Waves',
      color: '#F77F00',
      threshold: 10.0,
      current: 8.9,
      status: 'warning'
    }
  ];

  const generateDataPoint = (sensor, timestamp) => {
    const baseValue = sensor?.current;
    const variation = (Math.random() - 0.5) * (sensor?.threshold * 0.2);
    return {
      timestamp,
      value: Math.max(0, baseValue + variation),
      threshold: sensor?.threshold
    };
  };

  useEffect(() => {
    const generateInitialData = () => {
      const data = [];
      const now = Date.now();
      for (let i = 29; i >= 0; i--) {
        const timestamp = now - (i * 2000);
        const sensor = sensors?.find(s => s?.id === selectedSensor);
        data?.push(generateDataPoint(sensor, timestamp));
      }
      return data;
    };

    setSensorData(generateInitialData());

    const interval = setInterval(() => {
      const sensor = sensors?.find(s => s?.id === selectedSensor);
      const newPoint = generateDataPoint(sensor, Date.now());
      
      setSensorData(prev => {
        const updated = [...prev?.slice(1), newPoint];
        return updated;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedSensor]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return 'text-error';
      case 'warning': return 'text-warning';
      case 'normal': return 'text-success';
      default: return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'critical': return 'AlertCircle';
      case 'warning': return 'AlertTriangle';
      case 'normal': return 'CheckCircle';
      default: return 'Circle';
    }
  };

  const currentSensor = sensors?.find(s => s?.id === selectedSensor);

  return (
    <div className="bg-card rounded-xl border border-border geological-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Radio" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary">Real-time Sensor Data</h3>
              <p className="text-sm text-text-secondary">Live monitoring from 247 active sensors</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-sm text-success">
              <div className="w-2 h-2 bg-success rounded-full predictive-pulse" />
              <span>Streaming</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {sensors?.map((sensor) => (
            <button
              key={sensor?.id}
              onClick={() => setSelectedSensor(sensor?.id)}
              className={`p-3 rounded-lg border industrial-transition ${
                selectedSensor === sensor?.id
                  ? 'border-secondary bg-secondary/10' :'border-border bg-muted hover:border-accent'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon 
                  name={sensor?.icon} 
                  size={16} 
                  style={{ color: sensor?.color }}
                />
                <Icon 
                  name={getStatusIcon(sensor?.status)} 
                  size={12} 
                  className={getStatusColor(sensor?.status)}
                />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-primary truncate">{sensor?.name}</div>
                <div className="text-sm font-bold" style={{ color: sensor?.color }}>
                  {sensor?.current} {sensor?.unit}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Icon 
                name={currentSensor?.icon} 
                size={20} 
                style={{ color: currentSensor?.color }}
              />
              <div>
                <h4 className="font-semibold text-primary">{currentSensor?.name}</h4>
                <p className="text-sm text-text-secondary">Last 60 seconds</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold" style={{ color: currentSensor?.color }}>
                {currentSensor?.current} {currentSensor?.unit}
              </div>
              <div className="text-sm text-text-secondary">
                Threshold: {currentSensor?.threshold} {currentSensor?.unit}
              </div>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sensorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="timestamp"
                  type="number"
                  scale="time"
                  domain={['dataMin', 'dataMax']}
                  tickFormatter={(value) => new Date(value)?.toLocaleTimeString()}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <YAxis 
                  domain={[0, currentSensor?.threshold * 1.2]}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={currentSensor?.color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: currentSensor?.color }}
                />
                <Line
                  type="monotone"
                  dataKey="threshold"
                  stroke="#EF4444"
                  strokeWidth={1}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span className="text-sm font-medium text-primary">Average</span>
            </div>
            <div className="text-lg font-bold text-primary">
              {(sensorData?.reduce((sum, point) => sum + point?.value, 0) / sensorData?.length)?.toFixed(1)} {currentSensor?.unit}
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="BarChart3" size={16} className="text-warning" />
              <span className="text-sm font-medium text-primary">Peak</span>
            </div>
            <div className="text-lg font-bold text-primary">
              {Math.max(...sensorData?.map(point => point?.value))?.toFixed(1)} {currentSensor?.unit}
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-accent" />
              <span className="text-sm font-medium text-primary">Last Update</span>
            </div>
            <div className="text-lg font-bold text-primary">
              {new Date()?.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensorDataStream;