import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityCompliance = () => {
  const [activeTab, setActiveTab] = useState('security');

  const securityFeatures = [
    {
      category: 'Data Protection',
      icon: 'Shield',
      features: [
        {
          name: 'End-to-End Encryption',
          description: 'AES-256 encryption for data in transit and at rest',
          status: 'Implemented',
          level: 'Enterprise'
        },
        {
          name: 'Data Anonymization',
          description: 'Automatic PII removal and data masking',
          status: 'Implemented',
          level: 'Standard'
        },
        {
          name: 'Backup Encryption',
          description: 'Encrypted backups with key rotation',
          status: 'Implemented',
          level: 'Enterprise'
        }
      ]
    },
    {
      category: 'Access Control',
      icon: 'Lock',
      features: [
        {
          name: 'Multi-Factor Authentication',
          description: 'TOTP, SMS, and hardware token support',
          status: 'Implemented',
          level: 'Standard'
        },
        {
          name: 'Role-Based Access Control',
          description: 'Granular permissions and role management',
          status: 'Implemented',
          level: 'Standard'
        },
        {
          name: 'Single Sign-On (SSO)',
          description: 'SAML 2.0 and OAuth 2.0 integration',
          status: 'Implemented',
          level: 'Enterprise'
        }
      ]
    },
    {
      category: 'Monitoring & Auditing',
      icon: 'Eye',
      features: [
        {
          name: 'Activity Logging',
          description: 'Comprehensive audit trails for all actions',
          status: 'Implemented',
          level: 'Standard'
        },
        {
          name: 'Threat Detection',
          description: 'AI-powered anomaly detection and alerting',
          status: 'Implemented',
          level: 'Enterprise'
        },
        {
          name: 'Compliance Reporting',
          description: 'Automated compliance reports and dashboards',
          status: 'Implemented',
          level: 'Enterprise'
        }
      ]
    }
  ];

  const complianceStandards = [
    {
      standard: 'ISO 27001',
      fullName: 'Information Security Management',
      status: 'Certified',
      validUntil: '2025-12-31',
      description: 'International standard for information security management systems',
      requirements: [
        'Risk assessment and management',
        'Security policy implementation',
        'Incident response procedures',
        'Regular security audits'
      ]
    },
    {
      standard: 'SOC 2 Type II',
      fullName: 'Service Organization Control 2',
      status: 'Certified',
      validUntil: '2025-06-30',
      description: 'Auditing standard for service organizations storing customer data',
      requirements: [
        'Security controls evaluation',
        'Availability monitoring',
        'Processing integrity verification',
        'Confidentiality protection'
      ]
    },
    {
      standard: 'GDPR',
      fullName: 'General Data Protection Regulation',
      status: 'Compliant',
      validUntil: 'Ongoing',
      description: 'EU regulation on data protection and privacy',
      requirements: [
        'Data subject rights implementation',
        'Privacy by design principles',
        'Data breach notification procedures',
        'Data protection impact assessments'
      ]
    },
    {
      standard: 'NIST Cybersecurity',
      fullName: 'NIST Cybersecurity Framework',
      status: 'Aligned',
      validUntil: 'Ongoing',
      description: 'Framework for improving critical infrastructure cybersecurity',
      requirements: [
        'Identify security risks',
        'Protect critical assets',
        'Detect security events',
        'Respond to incidents'
      ]
    }
  ];

  const auditTrail = [
    {
      timestamp: '2025-01-08 14:15:23',
      user: 'admin@rockguard.ai',
      action: 'Security Policy Updated',
      details: 'Password complexity requirements modified',
      severity: 'Medium'
    },
    {
      timestamp: '2025-01-08 13:45:12',
      user: 'system@rockguard.ai',
      action: 'Automated Backup Completed',
      details: 'Daily encrypted backup to secure storage',
      severity: 'Low'
    },
    {
      timestamp: '2025-01-08 12:30:45',
      user: 'security@rockguard.ai',
      action: 'Threat Detection Alert',
      details: 'Unusual login pattern detected and blocked',
      severity: 'High'
    },
    {
      timestamp: '2025-01-08 11:20:18',
      user: 'admin@rockguard.ai',
      action: 'User Access Granted',
      details: 'New user added to Mining Engineers role',
      severity: 'Medium'
    }
  ];

  return (
    <div className="bg-white rounded-lg geological-shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-primary mb-2">Security & Compliance</h3>
        <p className="text-text-secondary">Enterprise-grade security with industry compliance standards</p>
      </div>
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
        {[
          { id: 'security', name: 'Security Features', icon: 'Shield' },
          { id: 'compliance', name: 'Compliance', icon: 'FileCheck' },
          { id: 'audit', name: 'Audit Trail', icon: 'Eye' }
        ]?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium industrial-transition ${
              activeTab === tab?.id
                ? 'bg-white text-primary geological-shadow'
                : 'text-text-secondary hover:text-primary'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.name}</span>
          </button>
        ))}
      </div>
      {/* Security Features Tab */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          {securityFeatures?.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-muted rounded-lg p-6">
              <h4 className="font-semibold text-primary mb-4 flex items-center">
                <Icon name={category?.icon} size={20} className="mr-2" />
                {category?.category}
              </h4>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category?.features?.map((feature, featureIndex) => (
                  <div key={featureIndex} className="bg-white rounded-lg p-4 border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-primary">{feature?.name}</h5>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          feature?.status === 'Implemented' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                        }`}>
                          {feature?.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          feature?.level === 'Enterprise' ?'bg-accent/10 text-accent' :'bg-surface text-text-secondary'
                        }`}>
                          {feature?.level}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-text-secondary">{feature?.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Compliance Tab */}
      {activeTab === 'compliance' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {complianceStandards?.map((standard, index) => (
              <div key={index} className="bg-muted rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-primary">{standard?.standard}</h4>
                    <p className="text-sm text-text-secondary">{standard?.fullName}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      standard?.status === 'Certified' 
                        ? 'bg-success/10 text-success' 
                        : standard?.status === 'Compliant' ?'bg-accent/10 text-accent' :'bg-warning/10 text-warning'
                    }`}>
                      {standard?.status}
                    </span>
                    <div className="text-xs text-text-secondary mt-1">
                      Valid until: {standard?.validUntil}
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-text-secondary mb-4">{standard?.description}</p>
                
                <div>
                  <h5 className="font-medium text-primary mb-2">Key Requirements:</h5>
                  <ul className="space-y-1">
                    {standard?.requirements?.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-start space-x-2 text-sm">
                        <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          
          {/* Certification Status */}
          <div className="bg-surface rounded-lg p-6">
            <h4 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name="Award" size={20} className="mr-2" />
              Certification Status Overview
            </h4>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-success mb-1">4</div>
                <div className="text-sm text-text-secondary">Active Certifications</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-accent mb-1">100%</div>
                <div className="text-sm text-text-secondary">Compliance Score</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-primary mb-1">0</div>
                <div className="text-sm text-text-secondary">Open Issues</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-secondary mb-1">Q2 2025</div>
                <div className="text-sm text-text-secondary">Next Audit</div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Audit Trail Tab */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <div className="bg-muted rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-primary">Recent Security Events</h4>
              <div className="flex items-center space-x-2">
                <Icon name="Download" size={16} className="text-accent" />
                <span className="text-sm text-text-secondary">Export Full Log</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {auditTrail?.map((event, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        event?.severity === 'High' ? 'bg-error' :
                        event?.severity === 'Medium'? 'bg-warning' : 'bg-success'
                      }`}></div>
                      <h5 className="font-medium text-primary">{event?.action}</h5>
                    </div>
                    <span className="text-xs text-text-secondary font-mono">{event?.timestamp}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary mb-1">{event?.details}</p>
                      <div className="flex items-center space-x-2">
                        <Icon name="User" size={12} className="text-text-secondary" />
                        <span className="text-xs text-text-secondary">{event?.user}</span>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      event?.severity === 'High' ? 'bg-error/10 text-error' :
                      event?.severity === 'Medium'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                    }`}>
                      {event?.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Audit Statistics */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-medium text-primary mb-2 flex items-center">
                <Icon name="Activity" size={16} className="mr-2" />
                Activity Summary
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Login Events:</span>
                  <span className="font-medium text-primary">1,247</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Data Access:</span>
                  <span className="font-medium text-primary">3,891</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Config Changes:</span>
                  <span className="font-medium text-primary">23</span>
                </div>
              </div>
            </div>
            
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-medium text-primary mb-2 flex items-center">
                <Icon name="AlertTriangle" size={16} className="mr-2" />
                Security Alerts
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">High Priority:</span>
                  <span className="font-medium text-error">2</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Medium Priority:</span>
                  <span className="font-medium text-warning">8</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Low Priority:</span>
                  <span className="font-medium text-success">15</span>
                </div>
              </div>
            </div>
            
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-medium text-primary mb-2 flex items-center">
                <Icon name="Clock" size={16} className="mr-2" />
                Response Times
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Avg Response:</span>
                  <span className="font-medium text-primary">2.3 min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">SLA Compliance:</span>
                  <span className="font-medium text-success">99.8%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Escalations:</span>
                  <span className="font-medium text-primary">3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityCompliance;