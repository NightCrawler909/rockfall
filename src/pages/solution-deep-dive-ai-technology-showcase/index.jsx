import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import TechnologyOverview from './components/TechnologyOverview';
import IntegrationShowcase from './components/IntegrationShowcase';
import PerformanceBenchmarks from './components/PerformanceBenchmarks';
import CaseStudyPreviews from './components/CaseStudyPreviews';

const SolutionDeepDive = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-16">
        <HeroSection />
        <TechnologyOverview />
        <IntegrationShowcase />
        <PerformanceBenchmarks />
        <CaseStudyPreviews />
      </main>
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
              </div>
              <span className="text-2xl font-bold">RockGuard AI</span>
            </div>
            <p className="text-white/80 mb-6">Transforming mining safety through predictive AI technology</p>
            <p className="text-white/60 text-sm">© 2025 RockGuard AI. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SolutionDeepDive;