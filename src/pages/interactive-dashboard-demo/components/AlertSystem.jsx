import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertSystem = ({ selectedRole, onAlertAction }) => {
  const [alerts, setAlerts] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filterLevel, setFilterLevel] = useState('all');

  const alertLevels = [
    { id: 'all', name: 'All Alerts', count: 0 },
    { id: 'critical', name: 'Critical', count: 0, color: 'bg-error' },
    { id: 'high', name: 'High', count: 0, color: 'bg-warning' },
    { id: 'medium', name: 'Medium', count: 0, color: 'bg-secondary' },
    { id: 'low', name: 'Low', count: 0, color: 'bg-success' }
  ];

  const mockAlerts = [
    {
      id: 'alert-001',
      level: 'critical',
      title: 'Structural Instability Detected',
      location: 'Tunnel Section A-7',
      timestamp: new Date(Date.now() - 300000),
      description: 'AI model detected 97% probability of rockfall within next hour. Immediate evacuation recommended.',
      sensor: 'Seismic Sensor #A7-03',
      confidence: 97,
      timeToEvent: '< 1 hour',
      status: 'active',
      actions: ['Evacuate Area', 'Deploy Support Team', 'Alert Emergency Services'],
      affectedPersonnel: 12
    },
    {
      id: 'alert-002',
      level: 'high',
      title: 'Ground Pressure Anomaly',
      location: 'Excavation Site B-12',
      timestamp: new Date(Date.now() - 900000),
      description: 'Unusual ground pressure patterns detected. Monitoring for potential ground shift.',
      sensor: 'Pressure Sensor #B12-01',
      confidence: 84,
      timeToEvent: '2-4 hours',
      status: 'acknowledged',
      actions: ['Increase Monitoring', 'Restrict Access', 'Prepare Contingency'],
      affectedPersonnel: 8
    },
    {
      id: 'alert-003',
      level: 'medium',
      title: 'Equipment Vibration Warning',
      location: 'Main Shaft D-1',
      timestamp: new Date(Date.now() - 1800000),
      description: 'Excavator #D1-05 showing abnormal vibration patterns. Maintenance check recommended.',
      sensor: 'Vibration Sensor #D1-05',
      confidence: 76,
      timeToEvent: '4-8 hours',
      status: 'in-progress',
      actions: ['Schedule Maintenance', 'Monitor Equipment', 'Backup Equipment'],
      affectedPersonnel: 3
    },
    {
      id: 'alert-004',
      level: 'low',
      title: 'Environmental Parameter Shift',
      location: 'Support Pillar C-3',
      timestamp: new Date(Date.now() - 3600000),
      description: 'Minor temperature and humidity fluctuations detected. Routine monitoring advised.',
      sensor: 'Environmental Sensor #C3-02',
      confidence: 68,
      timeToEvent: '12+ hours',
      status: 'resolved',
      actions: ['Continue Monitoring', 'Log Incident', 'Update Records'],
      affectedPersonnel: 0
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
  }, []);

  const getAlertIcon = (level) => {
    switch (level) {
      case 'critical': return 'AlertCircle';
      case 'high': return 'AlertTriangle';
      case 'medium': return 'Info';
      case 'low': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  const getAlertColor = (level) => {
    switch (level) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-secondary';
      case 'low': return 'text-success';
      default: return 'text-text-secondary';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-error text-error-foreground';
      case 'acknowledged': return 'bg-warning text-warning-foreground';
      case 'in-progress': return 'bg-accent text-accent-foreground';
      case 'resolved': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-text-secondary';
    }
  };

  const filteredAlerts = filterLevel === 'all' 
    ? alerts 
    : alerts?.filter(alert => alert?.level === filterLevel);

  const alertCounts = alertLevels?.map(level => ({
    ...level,
    count: level?.id === 'all' ? alerts?.length : alerts?.filter(alert => alert?.level === level?.id)?.length
  }));

  const formatTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp?.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m ago`;
    return `${minutes}m ago`;
  };

  return (
    <div className="bg-card rounded-xl border border-border geological-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-error rounded-lg flex items-center justify-center">
              <Icon name="Bell" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary">Alert Management System</h3>
              <p className="text-sm text-text-secondary">Real-time safety alerts and notifications</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Icon name="Settings" size={16} className="mr-2" />
              Configure
            </Button>
            <Button variant="default" size="sm" className="bg-secondary hover:bg-secondary/90">
              <Icon name="Plus" size={16} className="mr-2" />
              Test Alert
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto">
          {alertCounts?.map((level) => (
            <button
              key={level?.id}
              onClick={() => setFilterLevel(level?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium industrial-transition whitespace-nowrap ${
                filterLevel === level?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {level?.color && (
                <div className={`w-3 h-3 ${level?.color} rounded-full`} />
              )}
              <span>{level?.name}</span>
              <span className="bg-background text-primary px-2 py-1 rounded-full text-xs">
                {level?.count}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Alert List */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary mb-4">Active Alerts</h4>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredAlerts?.map((alert) => (
                <div
                  key={alert?.id}
                  className={`p-4 rounded-lg border cursor-pointer industrial-transition ${
                    selectedAlert?.id === alert?.id
                      ? 'border-secondary bg-secondary/10' :'border-border bg-muted hover:border-accent'
                  }`}
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getAlertIcon(alert?.level)} 
                        size={16} 
                        className={getAlertColor(alert?.level)}
                      />
                      <span className="font-medium text-primary text-sm">{alert?.title}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert?.status)}`}>
                      {alert?.status?.replace('-', ' ')}
                    </span>
                  </div>
                  
                  <div className="text-sm text-text-secondary mb-2">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} />
                        <span>{alert?.location}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{formatTimeAgo(alert?.timestamp)}</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-text-secondary">
                      <span>Confidence: {alert?.confidence}%</span>
                      <span>ETA: {alert?.timeToEvent}</span>
                    </div>
                    {alert?.affectedPersonnel > 0 && (
                      <div className="flex items-center space-x-1 text-xs text-error">
                        <Icon name="Users" size={12} />
                        <span>{alert?.affectedPersonnel} affected</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alert Details */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Alert Details</h4>
            {selectedAlert ? (
              <div className="bg-muted rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon 
                    name={getAlertIcon(selectedAlert?.level)} 
                    size={24} 
                    className={getAlertColor(selectedAlert?.level)}
                  />
                  <div>
                    <h5 className="font-semibold text-primary">{selectedAlert?.title}</h5>
                    <p className="text-sm text-text-secondary">{selectedAlert?.location}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h6 className="font-medium text-primary mb-2">Description</h6>
                    <p className="text-sm text-text-secondary">{selectedAlert?.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h6 className="font-medium text-primary mb-1">Sensor Source</h6>
                      <p className="text-sm text-text-secondary">{selectedAlert?.sensor}</p>
                    </div>
                    <div>
                      <h6 className="font-medium text-primary mb-1">Confidence Level</h6>
                      <p className="text-sm text-text-secondary">{selectedAlert?.confidence}%</p>
                    </div>
                    <div>
                      <h6 className="font-medium text-primary mb-1">Time to Event</h6>
                      <p className="text-sm text-text-secondary">{selectedAlert?.timeToEvent}</p>
                    </div>
                    <div>
                      <h6 className="font-medium text-primary mb-1">Personnel at Risk</h6>
                      <p className="text-sm text-text-secondary">{selectedAlert?.affectedPersonnel} workers</p>
                    </div>
                  </div>

                  <div>
                    <h6 className="font-medium text-primary mb-2">Recommended Actions</h6>
                    <div className="space-y-2">
                      {selectedAlert?.actions?.map((action, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          fullWidth
                          onClick={() => onAlertAction && onAlertAction(selectedAlert?.id, action)}
                        >
                          <Icon name="Play" size={14} className="mr-2" />
                          {action}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 pt-4 border-t border-border">
                    <Button variant="default" size="sm" className="bg-success hover:bg-success/90">
                      <Icon name="Check" size={16} className="mr-2" />
                      Acknowledge
                    </Button>
                    <Button variant="outline" size="sm">
                      <Icon name="MessageSquare" size={16} className="mr-2" />
                      Add Note
                    </Button>
                    <Button variant="outline" size="sm">
                      <Icon name="Share" size={16} className="mr-2" />
                      Escalate
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-muted rounded-lg p-12 text-center">
                <Icon name="Bell" size={48} className="text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">Select an alert to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertSystem;