import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Homepage from './pages/homepage-ai-mining-safety-platform';
import SolutionDeepDive from './pages/solution-deep-dive-ai-technology-showcase';
import TechnologyArchitecturePage from './pages/technology-architecture-technical-foundation';
import ImpactROICalculator from './pages/impact-roi-calculator';
import SmartIndiaHackathonJourney from './pages/smart-india-hackathon-journey-innovation-showcase';
import InteractiveDashboardDemo from './pages/interactive-dashboard-demo';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/homepage-ai-mining-safety-platform" element={<Homepage />} />
        <Route path="/solution-deep-dive-ai-technology-showcase" element={<SolutionDeepDive />} />
        <Route path="/technology-architecture-technical-foundation" element={<TechnologyArchitecturePage />} />
        <Route path="/impact-roi-calculator" element={<ImpactROICalculator />} />
        <Route path="/smart-india-hackathon-journey-innovation-showcase" element={<SmartIndiaHackathonJourney />} />
        <Route path="/interactive-dashboard-demo" element={<InteractiveDashboardDemo />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
