import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentMetric, setCurrentMetric] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const metrics = [
    { value: "98.7%", label: "Accident Prevention Rate", icon: "Shield" },
    { value: "45%", label: "Cost Reduction", icon: "TrendingDown" },
    { value: "24/7", label: "Continuous Monitoring", icon: "Clock" },
    { value: "15min", label: "Alert Response Time", icon: "Zap" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentMetric((prev) => (prev + 1) % metrics?.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary/95 to-accent overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-secondary rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-white rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-secondary rounded-full animate-pulse delay-500"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 lg:px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="text-white space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
              <Icon name="Award" size={16} className="text-secondary" />
              <span className="text-sm font-medium">Smart India Hackathon 2025 Winner</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="block">Predict.</span>
                <span className="block text-secondary">Prevent.</span>
                <span className="block">Protect.</span>
              </h1>
              <p className="text-xl lg:text-2xl text-white/90 leading-relaxed max-w-2xl">
                Transform mining safety from reactive to predictive with AI-powered geological risk assessment that saves lives before accidents happen.
              </p>
            </div>

            {/* Dynamic Metrics */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                    <Icon name={metrics?.[currentMetric]?.icon} size={24} color="white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">{metrics?.[currentMetric]?.value}</div>
                    <div className="text-white/80">{metrics?.[currentMetric]?.label}</div>
                  </div>
                </div>
              </div>
              
              {/* Metric Indicators */}
              <div className="flex space-x-2 mt-4">
                {metrics?.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === currentMetric ? 'bg-secondary w-8' : 'bg-white/30 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/interactive-dashboard-demo">
                <Button 
                  variant="default" 
                  size="lg" 
                  className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-4 rounded-xl"
                  iconName="Play"
                  iconPosition="left"
                  fullWidth
                >
                  Request Live Demo
                </Button>
              </Link>
              
              <Link to="/impact-roi-calculator">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-xl"
                  iconName="Calculator"
                  iconPosition="left"
                  fullWidth
                >
                  Calculate ROI
                </Button>
              </Link>
            </div>

            {/* Tertiary CTA */}
            <Link 
              to="/solution-deep-dive-ai-technology-showcase"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
            >
              <Icon name="PlayCircle" size={20} />
              <span className="font-medium">Watch Technology Overview</span>
              <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right Content - 3D Terrain Visualization */}
          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              {/* Simulated 3D Terrain */}
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/40 rounded-2xl relative overflow-hidden">
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-30">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <defs>
                      <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Risk Zones */}
                <div className="absolute top-4 left-4 w-16 h-16 bg-red-500/60 rounded-full animate-pulse flex items-center justify-center">
                  <Icon name="AlertTriangle" size={20} color="white" />
                </div>
                <div className="absolute top-1/2 right-6 w-12 h-12 bg-yellow-500/60 rounded-full animate-pulse delay-500 flex items-center justify-center">
                  <Icon name="AlertCircle" size={16} color="white" />
                </div>
                <div className="absolute bottom-8 left-1/3 w-10 h-10 bg-green-500/60 rounded-full animate-pulse delay-1000 flex items-center justify-center">
                  <Icon name="CheckCircle" size={14} color="white" />
                </div>

                {/* Scanning Line */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent animate-pulse"></div>
                </div>

                {/* Data Points */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl font-bold">Real-Time</div>
                    <div className="text-sm opacity-80">Geological Monitoring</div>
                  </div>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2 animate-pulse"></div>
                  <div className="text-xs text-white/80">Safe Zones</div>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mx-auto mb-2 animate-pulse"></div>
                  <div className="text-xs text-white/80">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-2 animate-pulse"></div>
                  <div className="text-xs text-white/80">High Risk</div>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 geological-shadow">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
                  <Icon name="TrendingUp" size={20} color="white" />
                </div>
                <div>
                  <div className="text-lg font-bold text-primary">99.2%</div>
                  <div className="text-xs text-text-secondary">Accuracy Rate</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 geological-shadow">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Users" size={20} color="white" />
                </div>
                <div>
                  <div className="text-lg font-bold text-primary">50K+</div>
                  <div className="text-xs text-text-secondary">Lives Protected</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <Icon name="ChevronDown" size={24} />
      </div>
    </section>
  );
};

export default HeroSection;