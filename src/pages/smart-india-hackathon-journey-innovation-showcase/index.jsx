import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import JourneyTimeline from './components/JourneyTimeline';
import TeamShowcase from './components/TeamShowcase';
import TechnicalAchievements from './components/TechnicalAchievements';
import HackathonHighlights from './components/HackathonHighlights';
import PostHackathonDevelopments from './components/PostHackathonDevelopments';

const SmartIndiaHackathonJourney = () => {
  return (
    <>
      <Helmet>
        <title>Smart India Hackathon Journey - Innovation Showcase | RockGuard AI</title>
        <meta 
          name="description" 
          content="Discover RockGuard AI's inspiring journey through Smart India Hackathon 2025 - from problem identification to award-winning AI solution that transforms mining safety." 
        />
        <meta name="keywords" content="Smart India Hackathon, AI mining safety, innovation showcase, hackathon winner, RockGuard AI journey" />
        <meta property="og:title" content="Smart India Hackathon Journey - Innovation Showcase | RockGuard AI" />
        <meta property="og:description" content="Experience the thrilling journey of RockGuard AI through Smart India Hackathon 2025, from concept to award-winning mining safety solution." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/smart-india-hackathon-journey-innovation-showcase" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSection />
          <JourneyTimeline />
          <TeamShowcase />
          <TechnicalAchievements />
          <HackathonHighlights />
          <PostHackathonDevelopments />
        </main>

        {/* Footer */}
        <footer className="bg-primary text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">R</span>
                  </div>
                  <div>
                    <div className="text-xl font-bold">RockGuard AI</div>
                    <div className="text-sm text-white/80">Mining Safety Innovation</div>
                  </div>
                </div>
                <p className="text-white/80 mb-4 max-w-md">
                  Transforming mining safety through predictive AI technology. From Smart India Hackathon winners to industry leaders.
                </p>
                <div className="text-sm text-white/60">
                  © {new Date()?.getFullYear()} RockGuard AI. All rights reserved.
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Innovation Journey</h4>
                <ul className="space-y-2 text-sm text-white/80">
                  <li><a href="#timeline" className="hover:text-white industrial-transition">Development Timeline</a></li>
                  <li><a href="#team" className="hover:text-white industrial-transition">Meet Our Team</a></li>
                  <li><a href="#achievements" className="hover:text-white industrial-transition">Technical Achievements</a></li>
                  <li><a href="#hackathon" className="hover:text-white industrial-transition">Hackathon Highlights</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Connect With Us</h4>
                <ul className="space-y-2 text-sm text-white/80">
                  <li><a href="mailto:team@rockguard.ai" className="hover:text-white industrial-transition">team@rockguard.ai</a></li>
                  <li><a href="tel:+911234567890" className="hover:text-white industrial-transition">+91 123 456 7890</a></li>
                  <li><a href="#" className="hover:text-white industrial-transition">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-white industrial-transition">GitHub</a></li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default SmartIndiaHackathonJourney;