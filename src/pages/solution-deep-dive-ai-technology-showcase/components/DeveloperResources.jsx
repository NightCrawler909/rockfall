import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeveloperResources = () => {
  const [activeResource, setActiveResource] = useState('sandbox');

  const resources = [
    {
      id: 'sandbox',
      name: 'Sandbox Environment',
      icon: 'Play',
      description: 'Test APIs and explore functionality'
    },
    {
      id: 'samples',
      name: 'Code Samples',
      icon: 'Code',
      description: 'Ready-to-use integration examples'
    },
    {
      id: 'tools',
      name: 'Developer Tools',
      icon: 'Wrench',
      description: 'SDKs, libraries, and utilities'
    },
    {
      id: 'community',
      name: 'Community',
      icon: 'Users',
      description: 'Forums, support, and collaboration'
    }
  ];

  const sandboxFeatures = [
    {
      name: 'Interactive API Explorer',
      description: 'Test all API endpoints with real-time responses and documentation',
      icon: 'Terminal',
      status: 'Available'
    },
    {
      name: 'Sample Data Sets',
      description: 'Pre-loaded geological data for testing prediction algorithms',
      icon: 'Database',
      status: 'Available'
    },
    {
      name: 'Visualization Tools',
      description: 'Interactive charts and maps for exploring prediction results',
      icon: 'BarChart3',
      status: 'Available'
    },
    {
      name: 'Webhook Testing',
      description: 'Test alert notifications and real-time event handling',
      icon: 'Webhook',
      status: 'Beta'
    }
  ];

  const codeSamples = [
    {
      title: 'Real-time Monitoring Setup',
      language: 'Python',
      description: 'Set up continuous monitoring with WebSocket connections',
      complexity: 'Intermediate',
      downloadCount: '2.3k',
      icon: 'Activity'
    },
    {
      title: 'Alert Integration',
      language: 'JavaScript',
      description: 'Integrate RockGuard alerts with existing notification systems',
      complexity: 'Beginner',
      downloadCount: '1.8k',
      icon: 'Bell'
    },
    {
      title: 'Data Visualization Dashboard',
      language: 'React',
      description: 'Build custom dashboards for geological data visualization',
      complexity: 'Advanced',
      downloadCount: '1.2k',
      icon: 'Monitor'
    },
    {
      title: 'Mobile App Integration',
      language: 'React Native',
      description: 'Mobile app integration for field personnel',
      complexity: 'Intermediate',
      downloadCount: '956',
      icon: 'Smartphone'
    }
  ];

  const developerTools = [
    {
      name: 'Python SDK',
      version: 'v2.1.0',
      description: 'Comprehensive Python library for RockGuard AI integration',
      downloads: '15.2k',
      icon: 'Package',
      language: 'Python'
    },
    {
      name: 'JavaScript SDK',
      version: 'v1.8.3',
      description: 'Browser and Node.js compatible JavaScript SDK',
      downloads: '12.7k',
      icon: 'Package',
      language: 'JavaScript'
    },
    {
      name: 'CLI Tools',
      version: 'v1.4.2',
      description: 'Command-line interface for deployment and management',
      downloads: '8.9k',
      icon: 'Terminal',
      language: 'Go'
    },
    {
      name: 'Postman Collection',
      version: 'v3.0.1',
      description: 'Complete API collection for testing and development',
      downloads: '6.4k',
      icon: 'FileText',
      language: 'JSON'
    }
  ];

  const communityStats = [
    { label: 'Active Developers', value: '2,847', icon: 'Users' },
    { label: 'Code Contributions', value: '1,234', icon: 'GitBranch' },
    { label: 'Forum Posts', value: '8,956', icon: 'MessageSquare' },
    { label: 'GitHub Stars', value: '4.2k', icon: 'Star' }
  ];

  const renderContent = () => {
    switch (activeResource) {
      case 'sandbox':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Sandbox Environment</h3>
              <p className="text-slate-600 mb-8">
                Explore RockGuard AI's capabilities in a safe, isolated environment with sample data and interactive tools.
              </p>
              <div className="flex justify-center space-x-4">
                <Button 
                  variant="default" 
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600"
                  iconName="Play"
                  iconPosition="left"
                >
                  Launch Sandbox
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="ExternalLink"
                  iconPosition="right"
                >
                  View Documentation
                </Button>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {sandboxFeatures?.map((feature, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={feature?.icon} size={20} className="text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-slate-900">{feature?.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          feature?.status === 'Available' ?'bg-green-100 text-green-700' :'bg-yellow-100 text-yellow-700'
                        }`}>
                          {feature?.status}
                        </span>
                      </div>
                      <p className="text-slate-600">{feature?.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 rounded-xl p-8">
              <h4 className="text-xl font-bold text-slate-900 mb-6">Getting Started</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h5 className="font-semibold text-slate-900 mb-2">Create Account</h5>
                  <p className="text-sm text-slate-600">Sign up for a free developer account to access the sandbox</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h5 className="font-semibold text-slate-900 mb-2">Get API Key</h5>
                  <p className="text-sm text-slate-600">Generate your sandbox API key for testing and development</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h5 className="font-semibold text-slate-900 mb-2">Start Testing</h5>
                  <p className="text-sm text-slate-600">Begin exploring APIs and building your integration</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'samples':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Code Samples</h3>
              <p className="text-slate-600 mb-8">
                Production-ready code examples to accelerate your RockGuard AI integration development.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {codeSamples?.map((sample, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={sample?.icon} size={20} className="text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-slate-900 mb-2">{sample?.title}</h4>
                      <p className="text-slate-600 mb-3">{sample?.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="flex items-center space-x-1">
                          <Icon name="Code" size={14} className="text-slate-500" />
                          <span className="text-slate-600">{sample?.language}</span>
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          sample?.complexity === 'Beginner' ? 'bg-green-100 text-green-700' :
                          sample?.complexity === 'Intermediate'? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {sample?.complexity}
                        </span>
                        <span className="flex items-center space-x-1">
                          <Icon name="Download" size={14} className="text-slate-500" />
                          <span className="text-slate-600">{sample?.downloadCount}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="outline" size="sm" iconName="Eye" iconPosition="left">
                      Preview
                    </Button>
                    <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'tools':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Developer Tools</h3>
              <p className="text-slate-600 mb-8">
                Official SDKs, libraries, and tools to streamline your RockGuard AI development workflow.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {developerTools?.map((tool, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={tool?.icon} size={20} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-slate-900">{tool?.name}</h4>
                        <span className="text-sm text-slate-500">{tool?.version}</span>
                      </div>
                      <p className="text-slate-600 mb-3">{tool?.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="flex items-center space-x-1">
                          <Icon name="Code" size={14} className="text-slate-500" />
                          <span className="text-slate-600">{tool?.language}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Icon name="Download" size={14} className="text-slate-500" />
                          <span className="text-slate-600">{tool?.downloads}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="default" size="sm" iconName="Download" iconPosition="left">
                      Install
                    </Button>
                    <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="right">
                      Documentation
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'community':
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Developer Community</h3>
              <p className="text-slate-600 mb-8">
                Connect with fellow developers, get support, and contribute to the RockGuard AI ecosystem.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {communityStats?.map((stat, index) => (
                <div key={index} className="text-center p-6 bg-white border border-slate-200 rounded-xl">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon name={stat?.icon} size={20} className="text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{stat?.value}</div>
                  <div className="text-sm text-slate-600">{stat?.label}</div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="MessageSquare" size={24} className="text-blue-600" />
                    <h4 className="text-xl font-semibold text-slate-900">Community Forum</h4>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Ask questions, share knowledge, and collaborate with other developers building on RockGuard AI.
                  </p>
                  <Button variant="outline" iconName="ExternalLink" iconPosition="right">
                    Join Forum
                  </Button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="Github" size={24} className="text-slate-900" />
                    <h4 className="text-xl font-semibold text-slate-900">Open Source</h4>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Contribute to our open-source projects, report issues, and help improve the platform.
                  </p>
                  <Button variant="outline" iconName="ExternalLink" iconPosition="right">
                    View on GitHub
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="HelpCircle" size={24} className="text-green-600" />
                    <h4 className="text-xl font-semibold text-slate-900">Technical Support</h4>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Get direct help from our engineering team for integration challenges and technical questions.
                  </p>
                  <Button variant="outline" iconName="ExternalLink" iconPosition="right">
                    Contact Support
                  </Button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="Calendar" size={24} className="text-purple-600" />
                    <h4 className="text-xl font-semibold text-slate-900">Developer Events</h4>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Join webinars, workshops, and conferences to learn about new features and best practices.
                  </p>
                  <Button variant="outline" iconName="ExternalLink" iconPosition="right">
                    View Events
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Icon name="Code" size={24} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-600 font-semibold text-lg">Developer Hub</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Build with RockGuard AI
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to integrate RockGuard AI into your mining operations, 
            from sandbox environments to production-ready tools and community support.
          </p>
        </div>

        {/* Resource Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {resources?.map((resource) => (
            <button
              key={resource?.id}
              onClick={() => setActiveResource(resource?.id)}
              className={`flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 ${
                activeResource === resource?.id
                  ? 'bg-slate-900 border-slate-900 text-white' :'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon name={resource?.icon} size={20} />
              <div className="text-left">
                <div className="font-semibold">{resource?.name}</div>
                <div className={`text-sm ${activeResource === resource?.id ? 'text-slate-300' : 'text-slate-500'}`}>
                  {resource?.description}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Resource Content */}
        <div className="bg-white rounded-2xl p-8 lg:p-12">
          {renderContent()}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Building?</h3>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are already building safer mining operations with RockGuard AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="default" 
              size="lg"
              className="bg-orange-500 hover:bg-orange-600"
              iconName="Rocket"
              iconPosition="left"
            >
              Get Started Free
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-slate-400 text-slate-300 hover:bg-slate-800"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperResources;