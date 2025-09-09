import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const IntegrationShowcase = () => {
  const [activeIntegration, setActiveIntegration] = useState('mining-equipment');

  const integrationCategories = [
    {
      id: 'mining-equipment',
      name: 'Mining Equipment',
      icon: 'Pickaxe',
      color: 'bg-blue-500',
      description: 'Heavy machinery and extraction equipment'
    },
    {
      id: 'safety-systems',
      name: 'Safety Systems',
      icon: 'Shield',
      color: 'bg-green-500',
      description: 'Emergency and monitoring systems'
    },
    {
      id: 'enterprise-software',
      name: 'Enterprise Software',
      icon: 'Building',
      color: 'bg-purple-500',
      description: 'Business and operational platforms'
    },
    {
      id: 'iot-sensors',
      name: 'IoT Sensors',
      icon: 'Wifi',
      color: 'bg-orange-500',
      description: 'Connected monitoring devices'
    }
  ];

  const integrationData = {
    'mining-equipment': {
      title: 'Mining Equipment Integration',
      subtitle: 'Seamless connectivity with heavy machinery and extraction systems',
      systems: [
        {
          name: 'Caterpillar Mining Trucks',
          type: 'Heavy Equipment',
          protocol: 'CAN Bus / Modbus',
          status: 'Active',
          dataPoints: '247 sensors',
          icon: 'Truck',
          compatibility: '98%'
        },
        {
          name: 'Komatsu Excavators',
          type: 'Excavation Equipment',
          protocol: 'Ethernet/IP',
          status: 'Active',
          dataPoints: '189 sensors',
          icon: 'Construction',
          compatibility: '95%'
        },
        {
          name: 'Atlas Copco Drill Rigs',
          type: 'Drilling Equipment',
          protocol: 'PROFINET',
          status: 'Active',
          dataPoints: '156 sensors',
          icon: 'Drill',
          compatibility: '97%'
        },
        {
          name: 'Sandvik Loaders',
          type: 'Material Handling',
          protocol: 'DeviceNet',
          status: 'Active',
          dataPoints: '203 sensors',
          icon: 'Package',
          compatibility: '96%'
        }
      ]
    },
    'safety-systems': {
      title: 'Safety Systems Integration',
      subtitle: 'Connected emergency response and monitoring infrastructure',
      systems: [
        {
          name: 'Honeywell Gas Detection',
          type: 'Environmental Monitoring',
          protocol: 'Modbus RTU',
          status: 'Active',
          dataPoints: '89 sensors',
          icon: 'Wind',
          compatibility: '99%'
        },
        {
          name: 'Siemens Fire Safety',
          type: 'Fire Detection System',
          protocol: 'BACnet',
          status: 'Active',
          dataPoints: '134 sensors',
          icon: 'Flame',
          compatibility: '98%'
        },
        {
          name: 'Motorola Radio Network',
          type: 'Communication System',
          protocol: 'P25 Digital',
          status: 'Active',
          dataPoints: '67 channels',
          icon: 'Radio',
          compatibility: '100%'
        },
        {
          name: 'Bosch Security Cameras',
          type: 'Video Surveillance',
          protocol: 'ONVIF',
          status: 'Active',
          dataPoints: '245 cameras',
          icon: 'Camera',
          compatibility: '97%'
        }
      ]
    },
    'enterprise-software': {
      title: 'Enterprise Software Integration',
      subtitle: 'Business intelligence and operational management platforms',
      systems: [
        {
          name: 'SAP Mining Solutions',
          type: 'ERP System',
          protocol: 'REST API',
          status: 'Active',
          dataPoints: '1,247 endpoints',
          icon: 'Database',
          compatibility: '94%'
        },
        {
          name: 'Microsoft Dynamics 365',
          type: 'CRM Platform',
          protocol: 'OData API',
          status: 'Active',
          dataPoints: '567 entities',
          icon: 'Users',
          compatibility: '96%'
        },
        {
          name: 'Tableau Analytics',
          type: 'Business Intelligence',
          protocol: 'GraphQL',
          status: 'Active',
          dataPoints: '89 dashboards',
          icon: 'BarChart3',
          compatibility: '99%'
        },
        {
          name: 'Slack Workspace',
          type: 'Communication Platform',
          protocol: 'WebSocket',
          status: 'Active',
          dataPoints: '23 channels',
          icon: 'MessageSquare',
          compatibility: '100%'
        }
      ]
    },
    'iot-sensors': {
      title: 'IoT Sensor Network Integration',
      subtitle: 'Connected monitoring devices and environmental sensors',
      systems: [
        {
          name: 'Bosch Environmental Sensors',
          type: 'Climate Monitoring',
          protocol: 'LoRaWAN',
          status: 'Active',
          dataPoints: '456 sensors',
          icon: 'Thermometer',
          compatibility: '98%'
        },
        {
          name: 'Honeywell Pressure Sensors',
          type: 'Structural Monitoring',
          protocol: 'Zigbee 3.0',
          status: 'Active',
          dataPoints: '234 sensors',
          icon: 'Gauge',
          compatibility: '97%'
        },
        {
          name: 'Siemens Vibration Sensors',
          type: 'Equipment Monitoring',
          protocol: 'WiFi 6',
          status: 'Active',
          dataPoints: '178 sensors',
          icon: 'Activity',
          compatibility: '99%'
        },
        {
          name: 'ABB Smart Meters',
          type: 'Power Monitoring',
          protocol: 'Modbus TCP',
          status: 'Active',
          dataPoints: '89 meters',
          icon: 'Zap',
          compatibility: '95%'
        }
      ]
    }
  };

  const activeData = integrationData?.[activeIntegration];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <Icon name="Link" size={24} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-600 font-semibold text-lg">System Integration</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Seamless Connectivity
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            RockGuard AI integrates effortlessly with existing mining infrastructure, 
            safety systems, and enterprise software through standardized protocols and APIs.
          </p>
        </div>

        {/* Integration Categories */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {integrationCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveIntegration(category?.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                activeIntegration === category?.id
                  ? 'bg-white border-slate-900 shadow-lg'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <div className={`w-12 h-12 ${category?.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon name={category?.icon} size={20} color="white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{category?.name}</h3>
              <p className="text-sm text-slate-600">{category?.description}</p>
            </button>
          ))}
        </div>

        {/* Active Integration Details */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">{activeData?.title}</h3>
            <p className="text-xl text-slate-600">{activeData?.subtitle}</p>
          </div>

          {/* Systems Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {activeData?.systems?.map((system, index) => (
              <div key={index} className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Icon name={system?.icon} size={20} className="text-slate-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">{system?.name}</h4>
                      <p className="text-sm text-slate-600">{system?.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-green-600">{system?.status}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Protocol</span>
                    <span className="text-sm font-medium text-slate-900">{system?.protocol}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Data Points</span>
                    <span className="text-sm font-medium text-slate-900">{system?.dataPoints}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Compatibility</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: system?.compatibility }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-green-600">{system?.compatibility}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Integration Benefits */}
          <div className="bg-slate-50 rounded-xl p-8">
            <h4 className="text-xl font-bold text-slate-900 mb-6">Integration Benefits</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon name="Zap" size={24} className="text-blue-600" />
                </div>
                <h5 className="font-semibold text-slate-900 mb-2">Rapid Deployment</h5>
                <p className="text-sm text-slate-600">
                  Plug-and-play integration with existing systems reduces implementation time by 70%
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon name="Shield" size={24} className="text-green-600" />
                </div>
                <h5 className="font-semibold text-slate-900 mb-2">Data Security</h5>
                <p className="text-sm text-slate-600">
                  End-to-end encryption and secure protocols protect sensitive operational data
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon name="TrendingUp" size={24} className="text-purple-600" />
                </div>
                <h5 className="font-semibold text-slate-900 mb-2">Scalable Architecture</h5>
                <p className="text-sm text-slate-600">
                  Modular design supports growth from pilot programs to enterprise-wide deployment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationShowcase;