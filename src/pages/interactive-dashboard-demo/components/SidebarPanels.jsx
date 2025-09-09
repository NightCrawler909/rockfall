import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SidebarPanels = ({ selectedRole, selectedSite }) => {
  const [activePanel, setActivePanel] = useState('equipment');

  const panels = [
    { id: 'equipment', name: 'Equipment', icon: 'Truck' },
    { id: 'environment', name: 'Environment', icon: 'Cloud' },
    { id: 'workforce', name: 'Workforce', icon: 'Users' },
    { id: 'reports', name: 'Reports', icon: 'FileText' }
  ];

  const equipmentData = [
    {
      id: 'EXC-001',
      name: 'Excavator Alpha',
      type: 'Heavy Excavator',
      status: 'operational',
      location: 'Tunnel Section A-7',
      operator: 'John Martinez',
      lastMaintenance: '2025-01-05',
      nextMaintenance: '2025-01-20',
      efficiency: 94,
      alerts: 0
    },
    {
      id: 'DRL-002',
      name: 'Drill Rig Beta',
      type: 'Rotary Drill',
      status: 'maintenance',
      location: 'Excavation Site B-12',
      operator: 'Sarah Chen',
      lastMaintenance: '2025-01-08',
      nextMaintenance: '2025-01-08',
      efficiency: 0,
      alerts: 1
    },
    {
      id: 'TRK-003',
      name: 'Haul Truck Gamma',
      type: 'Mining Truck',
      status: 'operational',
      location: 'Main Shaft D-1',
      operator: 'Mike Rodriguez',
      lastMaintenance: '2025-01-02',
      nextMaintenance: '2025-01-17',
      efficiency: 87,
      alerts: 0
    },
    {
      id: 'CNV-004',
      name: 'Conveyor Delta',
      type: 'Belt Conveyor',
      status: 'warning',
      location: 'Support Pillar C-3',
      operator: 'Automated',
      lastMaintenance: '2025-01-06',
      nextMaintenance: '2025-01-21',
      efficiency: 76,
      alerts: 2
    }
  ];

  const environmentData = [
    {
      parameter: 'Air Quality',
      value: 'Good',
      unit: 'AQI 45',
      status: 'normal',
      icon: 'Wind',
      trend: 'stable'
    },
    {
      parameter: 'Temperature',
      value: '28.5',
      unit: '°C',
      status: 'normal',
      icon: 'Thermometer',
      trend: 'up'
    },
    {
      parameter: 'Humidity',
      value: '65.2',
      unit: '%',
      status: 'normal',
      icon: 'Droplets',
      trend: 'down'
    },
    {
      parameter: 'Noise Level',
      value: '78.3',
      unit: 'dB',
      status: 'warning',
      icon: 'Volume2',
      trend: 'up'
    },
    {
      parameter: 'Dust Particles',
      value: '2.1',
      unit: 'mg/m³',
      status: 'normal',
      icon: 'Eye',
      trend: 'stable'
    },
    {
      parameter: 'Gas Levels',
      value: '45.7',
      unit: 'ppm',
      status: 'normal',
      icon: 'AlertTriangle',
      trend: 'down'
    }
  ];

  const workforceData = [
    {
      id: 'WRK-001',
      name: 'John Martinez',
      role: 'Equipment Operator',
      location: 'Tunnel Section A-7',
      shift: 'Day Shift (06:00-14:00)',
      status: 'active',
      safetyScore: 98,
      lastTraining: '2024-12-15',
      certifications: ['Heavy Equipment', 'Safety Protocol']
    },
    {
      id: 'WRK-002',
      name: 'Sarah Chen',
      role: 'Drill Operator',
      location: 'Excavation Site B-12',
      shift: 'Day Shift (06:00-14:00)',
      status: 'break',
      safetyScore: 96,
      lastTraining: '2024-12-20',
      certifications: ['Drilling Operations', 'First Aid']
    },
    {
      id: 'WRK-003',
      name: 'Mike Rodriguez',
      role: 'Truck Driver',
      location: 'Main Shaft D-1',
      shift: 'Day Shift (06:00-14:00)',
      status: 'active',
      safetyScore: 94,
      lastTraining: '2024-12-10',
      certifications: ['Commercial Driving', 'Hazmat']
    },
    {
      id: 'WRK-004',
      name: 'Lisa Wang',
      role: 'Safety Inspector',
      location: 'Support Pillar C-3',
      shift: 'Day Shift (06:00-14:00)',
      status: 'inspection',
      safetyScore: 100,
      lastTraining: '2024-12-25',
      certifications: ['Safety Inspection', 'Risk Assessment']
    }
  ];

  const reportsData = [
    {
      id: 'RPT-001',
      title: 'Daily Safety Report',
      type: 'Safety',
      date: '2025-01-08',
      status: 'completed',
      size: '2.4 MB',
      format: 'PDF'
    },
    {
      id: 'RPT-002',
      title: 'Equipment Maintenance Log',
      type: 'Maintenance',
      date: '2025-01-08',
      status: 'in-progress',
      size: '1.8 MB',
      format: 'Excel'
    },
    {
      id: 'RPT-003',
      title: 'Environmental Monitoring',
      type: 'Environmental',
      date: '2025-01-07',
      status: 'completed',
      size: '3.2 MB',
      format: 'PDF'
    },
    {
      id: 'RPT-004',
      title: 'Production Summary',
      type: 'Operations',
      date: '2025-01-07',
      status: 'completed',
      size: '1.5 MB',
      format: 'PDF'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': case'active': case'normal': case'completed':
        return 'text-success';
      case 'warning': case'break': case'in-progress':
        return 'text-warning';
      case 'maintenance': case'inspection':
        return 'text-accent';
      case 'critical': case'error':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'operational': case'active': case'normal': case'completed':
        return 'bg-success/10';
      case 'warning': case'break': case'in-progress':
        return 'bg-warning/10';
      case 'maintenance': case'inspection':
        return 'bg-accent/10';
      case 'critical': case'error':
        return 'bg-error/10';
      default:
        return 'bg-muted';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      case 'stable': return 'Minus';
      default: return 'Minus';
    }
  };

  const renderEquipmentPanel = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-primary">Equipment Status</h4>
        <span className="text-sm text-text-secondary">{equipmentData?.length} units</span>
      </div>
      
      <div className="space-y-3">
        {equipmentData?.map((equipment) => (
          <div key={equipment?.id} className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="Truck" size={16} className="text-primary" />
                <span className="font-medium text-primary text-sm">{equipment?.name}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBg(equipment?.status)} ${getStatusColor(equipment?.status)}`}>
                {equipment?.status}
              </span>
            </div>
            
            <div className="text-xs text-text-secondary space-y-1">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={10} />
                <span>{equipment?.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="User" size={10} />
                <span>{equipment?.operator}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Efficiency: {equipment?.efficiency}%</span>
                {equipment?.alerts > 0 && (
                  <span className="text-error">{equipment?.alerts} alerts</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEnvironmentPanel = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-primary">Environmental Conditions</h4>
        <div className="flex items-center space-x-1 text-sm text-success">
          <div className="w-2 h-2 bg-success rounded-full predictive-pulse" />
          <span>Live</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {environmentData?.map((env, index) => (
          <div key={index} className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name={env.icon} size={16} className={getStatusColor(env.status)} />
                <span className="font-medium text-primary text-sm">{env.parameter}</span>
              </div>
              <Icon name={getTrendIcon(env.trend)} size={14} className="text-text-secondary" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-lg font-bold text-primary">
                {env.value} <span className="text-sm font-normal text-text-secondary">{env.unit}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBg(env.status)} ${getStatusColor(env.status)}`}>
                {env.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWorkforcePanel = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-primary">Workforce Tracking</h4>
        <span className="text-sm text-text-secondary">{workforceData?.length} personnel</span>
      </div>
      
      <div className="space-y-3">
        {workforceData?.map((worker) => (
          <div key={worker?.id} className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-foreground">
                    {worker?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-primary text-sm">{worker?.name}</div>
                  <div className="text-xs text-text-secondary">{worker?.role}</div>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBg(worker?.status)} ${getStatusColor(worker?.status)}`}>
                {worker?.status}
              </span>
            </div>
            
            <div className="text-xs text-text-secondary space-y-1">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={10} />
                <span>{worker?.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={10} />
                <span>{worker?.shift}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Safety Score: {worker?.safetyScore}%</span>
                <span>{worker?.certifications?.length} certs</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReportsPanel = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-primary">Recent Reports</h4>
        <Icon name="Download" size={16} className="text-text-secondary cursor-pointer hover:text-primary" />
      </div>
      
      <div className="space-y-3">
        {reportsData?.map((report) => (
          <div key={report?.id} className="bg-muted rounded-lg p-4 cursor-pointer hover:bg-accent/10 industrial-transition">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} className="text-primary" />
                <span className="font-medium text-primary text-sm">{report?.title}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBg(report?.status)} ${getStatusColor(report?.status)}`}>
                {report?.status}
              </span>
            </div>
            
            <div className="text-xs text-text-secondary space-y-1">
              <div className="flex items-center justify-between">
                <span>{report?.type}</span>
                <span>{report?.date}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{report?.size}</span>
                <span>{report?.format}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActivePanel = () => {
    switch (activePanel) {
      case 'equipment': return renderEquipmentPanel();
      case 'environment': return renderEnvironmentPanel();
      case 'workforce': return renderWorkforcePanel();
      case 'reports': return renderReportsPanel();
      default: return renderEquipmentPanel();
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border geological-shadow">
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          {panels?.map((panel) => (
            <button
              key={panel?.id}
              onClick={() => setActivePanel(panel?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium industrial-transition ${
                activePanel === panel?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              <Icon name={panel?.icon} size={14} />
              <span className="hidden sm:inline">{panel?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-4 max-h-96 overflow-y-auto">
        {renderActivePanel()}
      </div>
    </div>
  );
};

export default SidebarPanels;