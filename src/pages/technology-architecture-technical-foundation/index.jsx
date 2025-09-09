import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import MLModelSpecs from './components/MLModelSpecs';
import InfrastructureRequirements from './components/InfrastructureRequirements';
import IntegrationCapabilities from './components/IntegrationCapabilities';
import SecurityCompliance from './components/SecurityCompliance';
import DevelopmentRoadmap from './components/DevelopmentRoadmap';

const TechnologyArchitecturePage = () => {
  const [activeSection, setActiveSection] = useState('architecture');

  const navigationSections = [
    { id: 'architecture', name: 'System Architecture', icon: 'Layers' },
    { id: 'ml-models', name: 'ML Models', icon: 'Brain' },
    { id: 'infrastructure', name: 'Infrastructure', icon: 'Server' },
    { id: 'integration', name: 'Integration', icon: 'Link' },
    { id: 'security', name: 'Security', icon: 'Shield' },
    { id: 'roadmap', name: 'Roadmap', icon: 'Map' }
  ];

  const technicalStats = [
    {
      metric: '99.7%',
      label: 'Prediction Accuracy',
      description: 'AI model accuracy in geological risk assessment',
      icon: 'Target',
      color: 'text-success'
    },
    {
      metric: '<100ms',
      label: 'Processing Latency',
      description: 'Real-time data processing and response time',
      icon: 'Zap',
      color: 'text-accent'
    },
    {
      metric: '99.9%',
      label: 'System Uptime',
      description: 'Enterprise-grade reliability and availability',
      icon: 'Activity',
      color: 'text-primary'
    },
    {
      metric: '256-bit',
      label: 'Encryption Standard',
      description: 'Military-grade data protection and security',
      icon: 'Lock',
      color: 'text-secondary'
    }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Technology Architecture - Technical Foundation | RockGuard AI</title>
        <meta name="description" content="Comprehensive technical documentation for RockGuard AI's mining safety platform. Explore system architecture, ML models, infrastructure requirements, and security compliance." />
        <meta name="keywords" content="mining technology, AI architecture, machine learning, geological prediction, mining safety, technical documentation" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Icon name="Cpu" size={24} className="text-secondary" />
                  <span className="text-secondary font-medium">Technical Foundation</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                  Technology Architecture
                </h1>
                <p className="text-xl text-primary-foreground/80 mb-8">
                  Comprehensive technical documentation for IT managers, mining engineers, and system integrators evaluating RockGuard AI's implementation feasibility and technical capabilities.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button variant="secondary" size="lg">
                    <Icon name="Download" size={20} className="mr-2" />
                    Technical Specifications
                  </Button>
                  <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                    <Icon name="Play" size={20} className="mr-2" />
                    Architecture Demo
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-primary-foreground/10 rounded-2xl p-8 backdrop-blur-sm">
                  <div className="grid grid-cols-2 gap-6">
                    {technicalStats?.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="w-12 h-12 bg-primary-foreground/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <Icon name={stat?.icon} size={24} className="text-secondary" />
                        </div>
                        <div className={`text-2xl font-bold mb-1 ${stat?.color}`}>{stat?.metric}</div>
                        <div className="text-sm font-medium text-primary-foreground mb-1">{stat?.label}</div>
                        <div className="text-xs text-primary-foreground/60">{stat?.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Bar */}
        <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-border">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="flex items-center space-x-1 py-4 overflow-x-auto">
              {navigationSections?.map((section) => (
                <button
                  key={section?.id}
                  onClick={() => scrollToSection(section?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap industrial-transition ${
                    activeSection === section?.id
                      ? 'bg-accent text-white' :'text-text-secondary hover:text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={section?.icon} size={16} />
                  <span>{section?.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 space-y-16">
          {/* System Architecture */}
          <section id="architecture">
            <ArchitectureDiagram />
          </section>

          {/* ML Model Specifications */}
          <section id="ml-models">
            <MLModelSpecs />
          </section>

          {/* Infrastructure Requirements */}
          <section id="infrastructure">
            <InfrastructureRequirements />
          </section>

          {/* Integration Capabilities */}
          <section id="integration">
            <IntegrationCapabilities />
          </section>

          {/* Security & Compliance */}
          <section id="security">
            <SecurityCompliance />
          </section>

          {/* Development Roadmap */}
          <section id="roadmap">
            <DevelopmentRoadmap />
          </section>
        </div>

        {/* Technical Support Section */}
        <section className="bg-muted py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">Technical Support & Resources</h2>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                Comprehensive support resources for implementation, troubleshooting, and ongoing maintenance
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg p-6 geological-shadow text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="BookOpen" size={24} className="text-accent" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Documentation</h3>
                <p className="text-sm text-text-secondary mb-4">
                  Complete API docs, implementation guides, and troubleshooting resources
                </p>
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="ExternalLink" size={14} className="mr-2" />
                  Access Docs
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 geological-shadow text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Users" size={24} className="text-success" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Developer Community</h3>
                <p className="text-sm text-text-secondary mb-4">
                  Connect with other developers, share experiences, and get help
                </p>
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="MessageCircle" size={14} className="mr-2" />
                  Join Community
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 geological-shadow text-center">
                <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Headphones" size={24} className="text-warning" />
                </div>
                <h3 className="font-semibold text-primary mb-2">24/7 Support</h3>
                <p className="text-sm text-text-secondary mb-4">
                  Enterprise support with guaranteed response times and SLA
                </p>
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="Phone" size={14} className="mr-2" />
                  Contact Support
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 geological-shadow text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Wrench" size={24} className="text-secondary" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Professional Services</h3>
                <p className="text-sm text-text-secondary mb-4">
                  Implementation consulting, training, and custom development
                </p>
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="Calendar" size={14} className="mr-2" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Implement RockGuard AI?</h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Our technical team is ready to help you evaluate, plan, and deploy RockGuard AI in your mining operations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg">
                <Icon name="Calendar" size={20} className="mr-2" />
                Schedule Technical Review
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                <Icon name="Download" size={20} className="mr-2" />
                Download Technical Brief
              </Button>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-surface py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
                <Icon name="Shield" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-bold text-primary">RockGuard AI</div>
                <div className="text-sm text-text-secondary">Technical Foundation</div>
              </div>
            </div>
            <div className="text-sm text-text-secondary">
              © {new Date()?.getFullYear()} RockGuard AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TechnologyArchitecturePage;