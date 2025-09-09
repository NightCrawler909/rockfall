import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import TechnologyOverview from './components/TechnologyOverview';
import IntegrationShowcase from './components/IntegrationShowcase';
import PerformanceBenchmarks from './components/PerformanceBenchmarks';
import CaseStudyPreviews from './components/CaseStudyPreviews';
import TechnicalDocumentation from './components/TechnicalDocumentation';
import DeveloperResources from './components/DeveloperResources';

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
        <TechnicalDocumentation />
        <DeveloperResources />
      </main>
    </div>
  );
};

export default SolutionDeepDive;