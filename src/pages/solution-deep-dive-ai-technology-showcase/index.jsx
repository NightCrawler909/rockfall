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
    </div>
  );
};

export default SolutionDeepDive;