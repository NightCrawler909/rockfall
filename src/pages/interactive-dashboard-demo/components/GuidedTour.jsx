import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GuidedTour = ({ isActive, onComplete, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const tourSteps = [
    {
      id: 'welcome',
      title: 'Welcome to RockGuard AI Dashboard',
      content: `This interactive demo showcases our AI-powered mining safety platform. You'll experience real-time monitoring, predictive analytics, and intelligent alert systems that protect mining operations worldwide.`,position: 'center',highlight: null,icon: 'Shield'
    },
    {
      id: 'risk-map',title: 'Geological Risk Map',
      content: `The risk map displays real-time geological hazards across your mining site. Color-coded zones indicate threat levels, with AI predictions showing potential incidents before they occur. Click on any risk area for detailed analysis.`,
      position: 'left',highlight: 'geological-risk-map',icon: 'Map'
    },
    {
      id: 'sensor-data',title: 'Live Sensor Monitoring',content: `Monitor 247 active sensors providing real-time data on seismic activity, ground pressure, temperature, and more. The system processes thousands of data points per second to detect anomalies instantly.`,position: 'right',highlight: 'sensor-data-stream',icon: 'Radio'
    },
    {
      id: 'alert-system',title: 'Intelligent Alert Management',content: `Our AI-powered alert system categorizes threats by severity and provides actionable recommendations. Each alert includes confidence levels, time-to-event predictions, and automated response protocols.`,position: 'left',highlight: 'alert-system',icon: 'Bell'
    },
    {
      id: 'sidebar-panels',title: 'Operational Insights',
      content: `Access detailed information about equipment status, environmental conditions, workforce tracking, and compliance reports. All data is integrated from your existing mining management systems.`,
      position: 'left',highlight: 'sidebar-panels',icon: 'Layers'
    },
    {
      id: 'performance',title: 'Performance Analytics',
      content: `Track system performance with real-time metrics including prediction accuracy (94.8%), system uptime (99.97%), and response times (0.23s). Export reports for regulatory compliance and management review.`,
      position: 'center',highlight: 'performance-metrics',icon: 'BarChart3'
    },
    {
      id: 'mobile-ready',title: 'Field-Ready Mobile Access',
      content: `The dashboard is fully responsive and optimized for mobile devices, ensuring safety managers can monitor operations and respond to alerts from anywhere in the mining site.`,
      position: 'center',highlight: null,icon: 'Smartphone'
    },
    {
      id: 'complete',title: 'Explore the Dashboard',content: `You're now ready to explore the full capabilities of RockGuard AI. Try interacting with different elements, toggle between mine sites, and experience how our AI technology transforms mining safety.`,
      position: 'center',
      highlight: null,
      icon: 'CheckCircle'
    }
  ];

  useEffect(() => {
    if (isActive) {
      setIsVisible(true);
      setCurrentStep(0);
    } else {
      setIsVisible(false);
    }
  }, [isActive]);

  const currentTourStep = tourSteps?.[currentStep];

  const handleNext = () => {
    if (currentStep < tourSteps?.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    setIsVisible(false);
    onComplete && onComplete();
  };

  const handleSkip = () => {
    setIsVisible(false);
    onSkip && onSkip();
  };

  if (!isVisible) return null;

  const getPositionClasses = (position) => {
    switch (position) {
      case 'center':
        return 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2';
      case 'left':
        return 'top-1/2 left-8 transform -translate-y-1/2';
      case 'right':
        return 'top-1/2 right-8 transform -translate-y-1/2';
      default:
        return 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2';
    }
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 industrial-transition">
        {/* Highlight Effect */}
        {currentTourStep?.highlight && (
          <div 
            className="absolute border-4 border-secondary rounded-lg geological-shadow-lg"
            style={{
              // This would need to be calculated based on the actual element position
              // For demo purposes, we'll use placeholder positioning top:'20%',
              left: '20%',
              width: '60%',
              height: '40%'
            }}
          />
        )}

        {/* Tour Card */}
        <div className={`absolute ${getPositionClasses(currentTourStep?.position)} w-full max-w-md mx-4`}>
          <div className="bg-card border border-border rounded-xl geological-shadow-lg p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                  <Icon name={currentTourStep?.icon} size={20} color="white" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">{currentTourStep?.title}</h3>
                  <p className="text-sm text-text-secondary">
                    Step {currentStep + 1} of {tourSteps?.length}
                  </p>
                </div>
              </div>
              <button
                onClick={handleSkip}
                className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted industrial-transition"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="mb-6">
              <p className="text-text-secondary leading-relaxed">
                {currentTourStep?.content}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
                <span>Progress</span>
                <span>{Math.round(((currentStep + 1) / tourSteps?.length) * 100)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-secondary h-2 rounded-full industrial-transition"
                  style={{ width: `${((currentStep + 1) / tourSteps?.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                >
                  <Icon name="ChevronLeft" size={16} className="mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSkip}
                  className="text-text-secondary"
                >
                  Skip Tour
                </Button>
              </div>

              <Button
                variant="default"
                size="sm"
                onClick={handleNext}
                className="bg-secondary hover:bg-secondary/90"
              >
                {currentStep === tourSteps?.length - 1 ? (
                  <>
                    <Icon name="CheckCircle" size={16} className="mr-2" />
                    Complete
                  </>
                ) : (
                  <>
                    Next
                    <Icon name="ChevronRight" size={16} className="ml-1" />
                  </>
                )}
              </Button>
            </div>

            {/* Quick Navigation Dots */}
            <div className="flex items-center justify-center space-x-2 mt-4 pt-4 border-t border-border">
              {tourSteps?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-2 h-2 rounded-full industrial-transition ${
                    index === currentStep
                      ? 'bg-secondary'
                      : index < currentStep
                      ? 'bg-success' :'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Floating Help Button */}
        <div className="absolute bottom-8 right-8">
          <div className="bg-card border border-border rounded-lg p-3 geological-shadow">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Icon name="HelpCircle" size={16} />
              <span>Press ESC to skip tour</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GuidedTour;