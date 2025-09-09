import React from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary/95 to-accent overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border border-white/20 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Icon name="Award" size={16} className="text-secondary" />
              <span className="text-sm font-medium">Smart India Hackathon 2025 Winner</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              From Concept to
              <span className="block text-secondary">Innovation Excellence</span>
            </h1>

            <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
              Discover the inspiring journey of RockGuard AI - from identifying critical mining safety gaps to developing award-winning AI solutions that protect lives and transform industries.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                variant="secondary" 
                size="lg"
                iconName="Play"
                iconPosition="left"
                className="bg-secondary hover:bg-secondary/90"
              >
                Watch Our Journey
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                iconName="Download"
                iconPosition="left"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Download Case Study
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">48hrs</div>
                <div className="text-sm text-white/80">Development Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">95%</div>
                <div className="text-sm text-white/80">Prediction Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">1st</div>
                <div className="text-sm text-white/80">Place Winner</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative z-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 geological-shadow-lg">
                <div className="aspect-video bg-gradient-to-br from-white/20 to-white/5 rounded-xl mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <Icon name="Trophy" size={64} className="text-secondary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">Innovation Award</h3>
                    <p className="text-white/80">Smart India Hackathon 2025</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-white">
                    <span className="text-sm">Problem Solving</span>
                    <span className="text-sm font-semibold">Excellent</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{width: '95%'}}></div>
                  </div>
                  
                  <div className="flex items-center justify-between text-white">
                    <span className="text-sm">Technical Innovation</span>
                    <span className="text-sm font-semibold">Outstanding</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{width: '98%'}}></div>
                  </div>
                  
                  <div className="flex items-center justify-between text-white">
                    <span className="text-sm">Social Impact</span>
                    <span className="text-sm font-semibold">Exceptional</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center">
              <Icon name="Lightbulb" size={24} className="text-secondary" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
              <Icon name="Code" size={20} className="text-white" />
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