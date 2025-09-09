import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalDocumentation = () => {
  const [activeSection, setActiveSection] = useState('api-reference');
  const [copiedCode, setCopiedCode] = useState('');

  const documentationSections = [
    {
      id: 'api-reference',
      name: 'API Reference',
      icon: 'Code',
      description: 'Complete API documentation and endpoints'
    },
    {
      id: 'system-requirements',
      name: 'System Requirements',
      icon: 'Server',
      description: 'Hardware and software specifications'
    },
    {
      id: 'deployment',
      name: 'Deployment Guide',
      icon: 'Rocket',
      description: 'Step-by-step deployment instructions'
    },
    {
      id: 'integration',
      name: 'Integration Examples',
      icon: 'Link',
      description: 'Code samples and integration patterns'
    }
  ];

  const apiEndpoints = [
    {
      method: 'GET',
      endpoint: '/api/v1/predictions',
      description: 'Retrieve current geological predictions',
      parameters: ['site_id', 'time_range', 'risk_level'],
      response: 'Prediction data with confidence scores'
    },
    {
      method: 'POST',
      endpoint: '/api/v1/sensors/data',
      description: 'Submit sensor data for analysis',
      parameters: ['sensor_id', 'timestamp', 'readings'],
      response: 'Data ingestion confirmation'
    },
    {
      method: 'GET',
      endpoint: '/api/v1/alerts',
      description: 'Get active alerts and warnings',
      parameters: ['severity', 'location', 'status'],
      response: 'Active alert information'
    },
    {
      method: 'POST',
      endpoint: '/api/v1/alerts/acknowledge',
      description: 'Acknowledge received alerts',
      parameters: ['alert_id', 'user_id', 'timestamp'],
      response: 'Acknowledgment confirmation'
    }
  ];

  const systemRequirements = {
    minimum: {
      cpu: 'Intel i5-8400 / AMD Ryzen 5 2600',
      memory: '16 GB RAM',
      storage: '500 GB SSD',
      network: '1 Gbps Ethernet',
      os: 'Ubuntu 20.04 LTS / Windows Server 2019'
    },
    recommended: {
      cpu: 'Intel i7-10700K / AMD Ryzen 7 3700X',
      memory: '32 GB RAM',
      storage: '1 TB NVMe SSD',
      network: '10 Gbps Ethernet',
      os: 'Ubuntu 22.04 LTS / Windows Server 2022'
    },
    enterprise: {
      cpu: 'Intel Xeon Gold 6248R / AMD EPYC 7402P',
      memory: '128 GB RAM',
      storage: '2 TB NVMe SSD RAID',
      network: '25 Gbps Ethernet',
      os: 'RHEL 8 / Ubuntu 22.04 LTS'
    }
  };

  const codeExamples = {
    python: `import requests
import json
from datetime import datetime

# Initialize RockGuard API client
class RockGuardClient:
    def __init__(self, api_key, base_url):
        self.api_key = api_key
        self.base_url = base_url
        self.headers = {
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json'
        }
    
    def get_predictions(self, site_id, time_range='24h'):
        """Retrieve geological predictions for a site"""
        url = f"{self.base_url}/api/v1/predictions"
        params = {
            'site_id': site_id,
            'time_range': time_range
        }
        
        response = requests.get(url, headers=self.headers, params=params)
        return response.json()
    
    def submit_sensor_data(self, sensor_data):
        """Submit sensor readings for analysis"""
        url = f"{self.base_url}/api/v1/sensors/data"
        
        response = requests.post(url, headers=self.headers, json=sensor_data)
        return response.json()

# Usage example
client = RockGuardClient('your-api-key', 'https://api.rockguard.ai')
predictions = client.get_predictions('site-001', '48h')
print(f"Risk Level: {predictions['risk_level']}")`,

    javascript: `// RockGuard AI JavaScript SDK
class RockGuardAPI {
    constructor(apiKey, baseUrl = 'https://api.rockguard.ai') {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.headers = {
            'Authorization': \`Bearer \${apiKey}\`,
            'Content-Type': 'application/json'
        };
    }

    async getPredictions(siteId, timeRange = '24h') {
        const url = \`\${this.baseUrl}/api/v1/predictions\`;
        const params = new URLSearchParams({
            site_id: siteId,
            time_range: timeRange
        });

        const response = await fetch(\`\${url}?\${params}\`, {
            headers: this.headers
        });

        return await response.json();
    }

    async submitSensorData(sensorData) {
        const url = \`\${this.baseUrl}/api/v1/sensors/data\`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify(sensorData)
        });

        return await response.json();
    }

    async getActiveAlerts(severity = 'all') {
        const url = \`\${this.baseUrl}/api/v1/alerts\`;
        const params = new URLSearchParams({ severity });

        const response = await fetch(\`\${url}?\${params}\`, {
            headers: this.headers
        });

        return await response.json();
    }
}

// Usage
const rockguard = new RockGuardAPI('your-api-key');
const predictions = await rockguard.getPredictions('site-001');
console.log('Current risk level:', predictions.risk_level);`,

    curl: `# Get current predictions
curl -X GET "https://api.rockguard.ai/api/v1/predictions?site_id=site-001&time_range=24h" \\
  -H "Authorization: Bearer your-api-key"\ -H"Content-Type: application/json"

# Submit sensor data
curl -X POST "https://api.rockguard.ai/api/v1/sensors/data" \\
  -H "Authorization: Bearer your-api-key"\ -H"Content-Type: application/json" \\
  -d '{
    "sensor_id": "seismic-001",
    "timestamp": "2025-01-08T14:17:13Z",
    "readings": {
      "acceleration_x": 0.023,
      "acceleration_y": 0.018,
      "acceleration_z": 0.041,
      "frequency": 15.7
    }
  }'

# Get active alerts
curl -X GET "https://api.rockguard.ai/api/v1/alerts?severity=high" \\
  -H "Authorization: Bearer your-api-key"\ -H"Content-Type: application/json"`
  };

  const handleCopyCode = (code, language) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(language);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'api-reference':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">API Endpoints</h3>
              <p className="text-slate-600 mb-6">
                RockGuard AI provides a comprehensive REST API for integrating geological prediction 
                capabilities into your existing systems.
              </p>
            </div>
            <div className="space-y-4">
              {apiEndpoints?.map((endpoint, index) => (
                <div key={index} className="border border-slate-200 rounded-lg p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      endpoint?.method === 'GET' ?'bg-green-100 text-green-700' :'bg-blue-100 text-blue-700'
                    }`}>
                      {endpoint?.method}
                    </span>
                    <code className="text-lg font-mono text-slate-900">{endpoint?.endpoint}</code>
                  </div>
                  <p className="text-slate-600 mb-4">{endpoint?.description}</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-semibold text-slate-900 mb-2">Parameters</h5>
                      <ul className="space-y-1">
                        {endpoint?.parameters?.map((param, i) => (
                          <li key={i} className="text-sm text-slate-600">
                            <code className="bg-slate-100 px-2 py-1 rounded">{param}</code>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900 mb-2">Response</h5>
                      <p className="text-sm text-slate-600">{endpoint?.response}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'system-requirements':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">System Requirements</h3>
              <p className="text-slate-600 mb-6">
                Choose the appropriate configuration based on your deployment scale and performance requirements.
              </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              {Object.entries(systemRequirements)?.map(([tier, specs]) => (
                <div key={tier} className="border border-slate-200 rounded-lg p-6">
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-slate-900 capitalize mb-2">{tier}</h4>
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center mx-auto ${
                      tier === 'minimum' ? 'bg-yellow-100' :
                      tier === 'recommended' ? 'bg-blue-100' : 'bg-purple-100'
                    }`}>
                      <Icon 
                        name={tier === 'minimum' ? 'Server' : tier === 'recommended' ? 'Cpu' : 'Database'} 
                        size={24} 
                        className={
                          tier === 'minimum' ? 'text-yellow-600' :
                          tier === 'recommended' ? 'text-blue-600' : 'text-purple-600'
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {Object.entries(specs)?.map(([component, spec]) => (
                      <div key={component} className="flex justify-between items-start">
                        <span className="text-sm font-medium text-slate-600 capitalize">
                          {component?.replace('_', ' ')}
                        </span>
                        <span className="text-sm text-slate-900 text-right">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'deployment':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Deployment Guide</h3>
              <p className="text-slate-600 mb-6">
                Step-by-step instructions for deploying RockGuard AI in your mining environment.
              </p>
            </div>
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: 'Environment Preparation',
                  description: 'Set up the server environment and install dependencies',
                  details: ['Install Ubuntu 22.04 LTS or compatible OS', 'Configure network settings and firewall rules', 'Install Docker and Docker Compose', 'Set up SSL certificates for secure communication']
                },
                {
                  step: 2,
                  title: 'Database Configuration',
                  description: 'Configure the database for storing sensor data and predictions',
                  details: ['Install PostgreSQL 14 or later', 'Create database and user accounts', 'Configure backup and replication', 'Import initial schema and seed data']
                },
                {
                  step: 3,
                  title: 'Application Deployment',
                  description: 'Deploy the RockGuard AI application stack',
                  details: ['Pull Docker images from registry', 'Configure environment variables', 'Start application containers', 'Verify service health and connectivity']
                },
                {
                  step: 4,
                  title: 'Sensor Integration',
                  description: 'Connect and configure geological monitoring sensors',
                  details: ['Install sensor communication drivers', 'Configure sensor network topology', 'Test data transmission and validation', 'Set up monitoring and alerting']
                },
                {
                  step: 5,
                  title: 'System Validation',
                  description: 'Validate the complete system functionality',
                  details: ['Run system health checks', 'Perform end-to-end testing', 'Configure user accounts and permissions', 'Schedule regular maintenance tasks']
                }
              ]?.map((step) => (
                <div key={step?.step} className="border border-slate-200 rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{step?.step}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-slate-900 mb-2">{step?.title}</h4>
                      <p className="text-slate-600 mb-4">{step?.description}</p>
                      <ul className="space-y-2">
                        {step?.details?.map((detail, i) => (
                          <li key={i} className="flex items-center space-x-2 text-sm text-slate-600">
                            <Icon name="CheckCircle" size={16} className="text-green-500" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'integration':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Integration Examples</h3>
              <p className="text-slate-600 mb-6">
                Code samples and integration patterns for connecting RockGuard AI with your systems.
              </p>
            </div>
            <div className="space-y-6">
              {Object.entries(codeExamples)?.map(([language, code]) => (
                <div key={language} className="border border-slate-200 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between bg-slate-50 px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <Icon name="Code" size={20} className="text-slate-600" />
                      <span className="font-semibold text-slate-900 capitalize">{language}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopyCode(code, language)}
                      iconName={copiedCode === language ? "Check" : "Copy"}
                      iconPosition="left"
                    >
                      {copiedCode === language ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  <div className="p-6">
                    <pre className="text-sm text-slate-800 overflow-x-auto">
                      <code>{code}</code>
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
              <Icon name="FileText" size={24} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-600 font-semibold text-lg">Technical Resources</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Developer Documentation
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive technical documentation, API references, and integration guides 
            to help you implement RockGuard AI in your mining operations.
          </p>
        </div>

        {/* Documentation Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {documentationSections?.map((section) => (
            <button
              key={section?.id}
              onClick={() => setActiveSection(section?.id)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                activeSection === section?.id
                  ? 'bg-slate-900 border-slate-900 text-white' :'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon name={section?.icon} size={20} />
              <div className="text-left">
                <div className="font-semibold">{section?.name}</div>
                <div className={`text-sm ${activeSection === section?.id ? 'text-slate-300' : 'text-slate-500'}`}>
                  {section?.description}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Documentation Content */}
        <div className="bg-slate-50 rounded-2xl p-8 lg:p-12">
          {renderContent()}
        </div>

        {/* Additional Resources */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-slate-50 rounded-xl">
            <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Icon name="Download" size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">SDK Downloads</h3>
            <p className="text-slate-600 mb-6">
              Download official SDKs for Python, JavaScript, and other popular languages.
            </p>
            <Button variant="outline" iconName="ExternalLink" iconPosition="right">
              Download SDKs
            </Button>
          </div>

          <div className="text-center p-8 bg-slate-50 rounded-xl">
            <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Icon name="PlayCircle" size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Video Tutorials</h3>
            <p className="text-slate-600 mb-6">
              Step-by-step video guides for installation, configuration, and integration.
            </p>
            <Button variant="outline" iconName="ExternalLink" iconPosition="right">
              Watch Tutorials
            </Button>
          </div>

          <div className="text-center p-8 bg-slate-50 rounded-xl">
            <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Icon name="MessageCircle" size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Developer Support</h3>
            <p className="text-slate-600 mb-6">
              Get help from our technical team and connect with the developer community.
            </p>
            <Button variant="outline" iconName="ExternalLink" iconPosition="right">
              Get Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalDocumentation;