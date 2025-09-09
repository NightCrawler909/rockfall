import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ProblemStatistics from './components/ProblemStatistics';
import TechnologyPreview from './components/TechnologyPreview';
import DashboardSimulation from './components/DashboardSimulation';
import SocialProof from './components/SocialProof';
import ImpactMetrics from './components/ImpactMetrics';
import CallToAction from './components/CallToAction';

const Homepage = () => {
  return (
    <>
      <Helmet>
        <title>RockGuard AI - Predict. Prevent. Protect. | AI-Powered Mining Safety Platform</title>
        <meta name="description" content="Transform mining safety from reactive to predictive with RockGuard AI. 98.7% accident prevention rate, 72-hour advance warnings, and 45% cost reduction. Smart India Hackathon 2025 winner." />
        <meta name="keywords" content="mining safety, AI prediction, geological risk assessment, mining accidents prevention, predictive analytics, Smart India Hackathon" />
        <meta property="og:title" content="RockGuard AI - Revolutionary Mining Safety Platform" />
        <meta property="og:description" content="AI-powered geological risk prediction that prevents mining accidents before they happen. Join 50K+ protected workers worldwide." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage-ai-mining-safety-platform" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          <ProblemStatistics />
          <TechnologyPreview />
          <DashboardSimulation />
          <SocialProof />
          <ImpactMetrics />
          <CallToAction />
        </main>
      </div>
    </>
  );
};

export default Homepage;