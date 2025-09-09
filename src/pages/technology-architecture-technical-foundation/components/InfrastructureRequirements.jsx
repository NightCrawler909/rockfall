import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const InfrastructureRequirements = () => {
  const [selectedDeployment, setSelectedDeployment] = useState('cloud');

  const deploymentOptions = [
    {
      id: 'cloud',
      name: 'Cloud Deployment',
      icon: 'Cloud',
      description: 'Fully managed cloud infrastructure with auto-scaling',
      requirements: {
        compute: 'AWS EC2 c5.2xlarge or equivalent',
        storage: '500GB SSD with automated backups',
        network: 'VPC with dedicated subnets',
        database: 'RDS PostgreSQL 13+ with read replicas'
      },
      specifications: [
        '8 vCPUs, 16GB RAM minimum',
        '99.9% uptime SLA guarantee',
        'Auto-scaling based on load',
        'Global CDN distribution',
        'Disaster recovery included'
      ],
      cost: '₹2,500/month'
    },
    {
      id: 'hybrid',
      name: 'Hybrid Deployment',
      icon: 'GitBranch',
      description: 'Edge computing with cloud backup and analytics',
      requirements: {
        edge: 'Industrial edge devices (IP67 rated)',
        cloud: 'Reduced cloud footprint for analytics',
        connectivity: '4G/5G with satellite backup',
        storage: 'Local 1TB + cloud synchronization'
      },
      specifications: [
        'Edge: 4 cores, 8GB RAM, fanless',
        'Operates in -40°C to +85°C',
        'Offline capability up to 72 hours',
        'Encrypted data transmission',
        'Remote monitoring and updates'
      ],
      cost: '₹4,200/month'
    },
    {
      id: 'onpremise',
      name: 'On-Premise',
      icon: 'Server',
      description: 'Complete local deployment for maximum security',
      requirements: {
        servers: 'Dell PowerEdge R750 or equivalent',
        storage: 'SAN with RAID 10 configuration',
        network: 'Redundant 10Gb Ethernet',
        backup: 'Tape backup with offsite storage'
      },
      specifications: [
        '2x Intel Xeon Gold processors',
        '128GB ECC RAM, 10TB storage',
        'Redundant power supplies',
        'Hardware security modules',
        'Professional services included'
      ],
      cost: '₹85,000 initial'
    }
  ];

  const networkRequirements = [
    {
      type: 'Minimum Bandwidth',
      requirement: '10 Mbps upload',
      description: 'For real-time sensor data transmission'
    },
    {
      type: 'Recommended Bandwidth',
      requirement: '100 Mbps upload',
      description: 'For optimal performance with video feeds'
    },
    {
      type: 'Latency',
      requirement: '< 100ms',
      description: 'To cloud services for real-time processing'
    },
    {
      type: 'Redundancy',
      requirement: 'Dual ISP',
      description: 'Primary and backup internet connections'
    }
  ];

  const currentDeployment = deploymentOptions?.find(option => option?.id === selectedDeployment);

  return (
    <div className="bg-white rounded-lg geological-shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">Infrastructure Requirements</h3>
        <p className="text-text-secondary">Scalable deployment options for various mining environments</p>
      </div>
      <div className="space-y-8">
        {/* Deployment Options */}
        <div>
          <h4 className="font-semibold text-primary mb-4">Deployment Options</h4>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {deploymentOptions?.map((option) => (
              <button
                key={option?.id}
                onClick={() => setSelectedDeployment(option?.id)}
                className={`p-4 rounded-lg border text-left industrial-transition ${
                  selectedDeployment === option?.id
                    ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedDeployment === option?.id ? 'bg-accent text-white' : 'bg-muted text-text-secondary'
                  }`}>
                    <Icon name={option?.icon} size={20} />
                  </div>
                  <div>
                    <h5 className="font-medium text-primary">{option?.name}</h5>
                    <p className="text-sm text-text-secondary">{option?.cost}</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary">{option?.description}</p>
              </button>
            ))}
          </div>

          {/* Selected Deployment Details */}
          <div className="bg-muted rounded-lg p-6">
            <h5 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name={currentDeployment?.icon} size={20} className="mr-2" />
              {currentDeployment?.name} Specifications
            </h5>
            
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <h6 className="font-medium text-primary mb-3">Technical Requirements</h6>
                <div className="space-y-3">
                  {Object.entries(currentDeployment?.requirements)?.map(([key, value]) => (
                    <div key={key} className="flex justify-between items-start">
                      <span className="text-sm text-text-secondary capitalize">{key}:</span>
                      <span className="text-sm font-medium text-primary text-right ml-4">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h6 className="font-medium text-primary mb-3">Key Specifications</h6>
                <ul className="space-y-2">
                  {currentDeployment?.specifications?.map((spec, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="text-text-secondary">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Network Requirements */}
        <div>
          <h4 className="font-semibold text-primary mb-4">Network Requirements</h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {networkRequirements?.map((req, index) => (
              <div key={index} className="bg-surface rounded-lg p-4">
                <h5 className="font-medium text-primary mb-2">{req?.type}</h5>
                <div className="text-lg font-bold text-accent mb-1">{req?.requirement}</div>
                <p className="text-sm text-text-secondary">{req?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Security Requirements */}
        <div>
          <h4 className="font-semibold text-primary mb-4">Security & Compliance</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-medium text-primary mb-3 flex items-center">
                <Icon name="Shield" size={16} className="mr-2" />
                Security Features
              </h5>
              <ul className="space-y-2">
                {[
                  'End-to-end AES-256 encryption',
                  'Multi-factor authentication',
                  'Role-based access control',
                  'Audit logging and monitoring',
                  'Regular security assessments'
                ]?.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2 text-sm">
                    <Icon name="Lock" size={14} className="text-success" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-medium text-primary mb-3 flex items-center">
                <Icon name="FileCheck" size={16} className="mr-2" />
                Compliance Standards
              </h5>
              <ul className="space-y-2">
                {[
                  'ISO 27001 Information Security',
                  'SOC 2 Type II Certification',
                  'GDPR Data Protection',
                  'Mining Industry Standards',
                  'Regional Safety Regulations'
                ]?.map((standard, index) => (
                  <li key={index} className="flex items-center space-x-2 text-sm">
                    <Icon name="Award" size={14} className="text-accent" />
                    <span className="text-text-secondary">{standard}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfrastructureRequirements;