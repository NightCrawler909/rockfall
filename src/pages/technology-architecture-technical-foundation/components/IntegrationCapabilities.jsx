import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const IntegrationCapabilities = () => {
  const [selectedCategory, setSelectedCategory] = useState('mining');

  const integrationCategories = [
    {
      id: 'mining',
      name: 'Mining Systems',
      icon: 'Pickaxe',
      description: 'Core mining management and operational systems',
      integrations: [
        {
          name: 'Mine Planning Software',
          systems: ['Surpac', 'MineSight', 'Deswik', 'Vulcan'],
          apiType: 'REST API',
          dataFlow: 'Bidirectional',
          status: 'Available'
        },
        {
          name: 'Fleet Management',
          systems: ['Caterpillar MineStar', 'Komatsu FrontRunner', 'Hexagon HxGN'],
          apiType: 'WebSocket',
          dataFlow: 'Real-time',
          status: 'Available'
        },
        {
          name: 'Geological Modeling',
          systems: ['Leapfrog', 'Micromine', 'Datamine', 'GeoVia'],
          apiType: 'File Exchange',
          dataFlow: 'Import/Export',
          status: 'Available'
        }
      ]
    },
    {
      id: 'safety',
      name: 'Safety Equipment',
      icon: 'Shield',
      description: 'Safety monitoring and emergency response systems',
      integrations: [
        {
          name: 'Gas Detection Systems',
          systems: ['Honeywell', 'MSA Safety', 'Draeger', 'Industrial Scientific'],
          apiType: 'MQTT',
          dataFlow: 'Real-time',
          status: 'Available'
        },
        {
          name: 'Emergency Communication',
          systems: ['Motorola MOTOTRBO', 'Kenwood NX-5000', 'Icom IDAS'],
          apiType: 'TCP/IP',
          dataFlow: 'Bidirectional',
          status: 'Available'
        },
        {
          name: 'Personnel Tracking',
          systems: ['Newtrax', 'MineCare', 'Becker Mining', 'Strata Worldwide'],
          apiType: 'REST API',
          dataFlow: 'Real-time',
          status: 'Available'
        }
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise Software',
      icon: 'Building',
      description: 'Business management and enterprise resource planning',
      integrations: [
        {
          name: 'ERP Systems',
          systems: ['SAP', 'Oracle', 'Microsoft Dynamics', 'Infor'],
          apiType: 'SOAP/REST',
          dataFlow: 'Bidirectional',
          status: 'Available'
        },
        {
          name: 'Business Intelligence',
          systems: ['Tableau', 'Power BI', 'QlikView', 'Looker'],
          apiType: 'ODBC/JDBC',
          dataFlow: 'Export',
          status: 'Available'
        },
        {
          name: 'Document Management',
          systems: ['SharePoint', 'Documentum', 'Alfresco', 'Box'],
          apiType: 'REST API',
          dataFlow: 'Bidirectional',
          status: 'Available'
        }
      ]
    },
    {
      id: 'iot',
      name: 'IoT & Sensors',
      icon: 'Wifi',
      description: 'Internet of Things devices and sensor networks',
      integrations: [
        {
          name: 'Sensor Networks',
          systems: ['LoRaWAN', 'Zigbee', 'WiFi 6', 'Cellular IoT'],
          apiType: 'MQTT/CoAP',
          dataFlow: 'Real-time',
          status: 'Available'
        },
        {
          name: 'Edge Computing',
          systems: ['AWS IoT Greengrass', 'Azure IoT Edge', 'Google Cloud IoT'],
          apiType: 'gRPC',
          dataFlow: 'Bidirectional',
          status: 'Available'
        },
        {
          name: 'Industrial Protocols',
          systems: ['Modbus', 'OPC-UA', 'Profinet', 'EtherNet/IP'],
          apiType: 'Protocol Gateway',
          dataFlow: 'Real-time',
          status: 'Available'
        }
      ]
    }
  ];

  const apiDocumentation = [
    {
      endpoint: '/api/v1/sensors/data',
      method: 'POST',
      description: 'Submit real-time sensor data',
      authentication: 'API Key + OAuth 2.0'
    },
    {
      endpoint: '/api/v1/predictions/risk',
      method: 'GET',
      description: 'Retrieve risk predictions',
      authentication: 'JWT Token'
    },
    {
      endpoint: '/api/v1/alerts/subscribe',
      method: 'WebSocket',
      description: 'Real-time alert notifications',
      authentication: 'Bearer Token'
    },
    {
      endpoint: '/api/v1/reports/generate',
      method: 'POST',
      description: 'Generate custom reports',
      authentication: 'API Key'
    }
  ];

  const currentCategory = integrationCategories?.find(cat => cat?.id === selectedCategory);

  return (
    <div className="bg-white rounded-lg geological-shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">Integration Capabilities</h3>
        <p className="text-text-secondary">Seamless connectivity with existing mining and enterprise systems</p>
      </div>
      <div className="space-y-8">
        {/* Category Selection */}
        <div>
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            {integrationCategories?.map((category) => (
              <button
                key={category?.id}
                onClick={() => setSelectedCategory(category?.id)}
                className={`p-4 rounded-lg border text-left industrial-transition ${
                  selectedCategory === category?.id
                    ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                  selectedCategory === category?.id ? 'bg-accent text-white' : 'bg-muted text-text-secondary'
                }`}>
                  <Icon name={category?.icon} size={24} />
                </div>
                <h4 className="font-medium text-primary mb-1">{category?.name}</h4>
                <p className="text-sm text-text-secondary">{category?.description}</p>
              </button>
            ))}
          </div>

          {/* Integration Details */}
          <div className="bg-muted rounded-lg p-6">
            <h4 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name={currentCategory?.icon} size={20} className="mr-2" />
              {currentCategory?.name} Integrations
            </h4>
            
            <div className="space-y-4">
              {currentCategory?.integrations?.map((integration, index) => (
                <div key={index} className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium text-primary">{integration?.name}</h5>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      integration?.status === 'Available' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                    }`}>
                      {integration?.status}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                    <div>
                      <span className="text-sm text-text-secondary">API Type:</span>
                      <div className="font-medium text-primary">{integration?.apiType}</div>
                    </div>
                    <div>
                      <span className="text-sm text-text-secondary">Data Flow:</span>
                      <div className="font-medium text-primary">{integration?.dataFlow}</div>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-sm text-text-secondary">Supported Systems:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {integration?.systems?.map((system, sysIndex) => (
                          <span key={sysIndex} className="px-2 py-1 bg-surface text-xs rounded">
                            {system}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* API Documentation */}
        <div>
          <h4 className="font-semibold text-primary mb-4">API Documentation</h4>
          <div className="bg-surface rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h5 className="font-medium text-primary">REST API Endpoints</h5>
              <div className="flex items-center space-x-2">
                <Icon name="Book" size={16} className="text-accent" />
                <span className="text-sm text-text-secondary">Full documentation available</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {apiDocumentation?.map((api, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 rounded text-xs font-mono font-medium ${
                        api?.method === 'GET' ? 'bg-success/10 text-success' :
                        api?.method === 'POST'? 'bg-accent/10 text-accent' : 'bg-secondary/10 text-secondary'
                      }`}>
                        {api?.method}
                      </span>
                      <code className="text-sm font-mono text-primary">{api?.endpoint}</code>
                    </div>
                    <Icon name="ExternalLink" size={16} className="text-text-secondary" />
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{api?.description}</p>
                  <div className="flex items-center space-x-2">
                    <Icon name="Lock" size={14} className="text-warning" />
                    <span className="text-xs text-text-secondary">{api?.authentication}</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* <div className="mt-6 p-4 bg-accent/5 rounded-lg border border-accent/20">
              <div className="flex items-start space-x-3">
                <Icon name="Info" size={16} className="text-accent mt-0.5" />
                <div>
                  <h6 className="font-medium text-primary mb-1">Developer Resources</h6>
                  <p className="text-sm text-text-secondary mb-2">
                    Complete API documentation, SDKs, and integration examples available in our developer portal.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-white text-xs rounded border">Python SDK</span>
                    <span className="px-2 py-1 bg-white text-xs rounded border">Node.js SDK</span>
                    <span className="px-2 py-1 bg-white text-xs rounded border">Java SDK</span>
                    <span className="px-2 py-1 bg-white text-xs rounded border">Postman Collection</span>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationCapabilities;