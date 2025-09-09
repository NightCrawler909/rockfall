import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CalculatorForm from './components/CalculatorForm';
import ResultsOverview from './components/ResultsOverview';
import ROIChart from './components/ROIChart';
import ComparisonTable from './components/ComparisonTable';
import SensitivityAnalysis from './components/SensitivityAnalysis';
import ExportReport from './components/ExportReport';

const ImpactROICalculator = () => {
  const [calculationResults, setCalculationResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [sensitivityResults, setSensitivityResults] = useState(null);

  const calculateROI = async (formData) => {
    setIsCalculating(true);
    
    // Simulate calculation process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Calculate results based on form data
    const workforce = parseInt(formData?.workforce);
    const currentIncidents = parseInt(formData?.currentIncidents);
    const monitoringCosts = parseInt(formData?.monitoringCosts);
    const insurancePremium = parseInt(formData?.insurancePremium);
    const downtime = parseInt(formData?.downtime) || 0;
    const complianceFines = parseInt(formData?.complianceFines) || 0;
    
    // Industry benchmarks and RockGuard performance metrics
    const accidentReduction = formData?.mineType === 'underground' ? 87 : 
                             formData?.mineType === 'surface' ? 82 : 85;
    
    const implementationCostBase = workforce < 100 ? 180000 :
                                  workforce < 500 ? 320000 :
                                  workforce < 1000 ? 580000 : 850000;
    
    const implementationCost = implementationCostBase * (formData?.mineType === 'underground' ? 1.2 : 1.0);
    
    // Calculate savings
    const incidentCostPerEvent = 125000; // Industry average
    const incidentsPrevented = Math.round(currentIncidents * (accidentReduction / 100));
    const incidentSavings = incidentsPrevented * incidentCostPerEvent;
    
    const monitoringSavings = monitoringCosts * 0.3; // 30% reduction
    const insuranceSavings = insurancePremium * 0.25; // 25% reduction
    const downtimeSavings = downtime * 850; // ₹850 per hour saved
    const complianceSavings = complianceFines * 0.9; // 90% reduction
    
    const annualSavings = incidentSavings + monitoringSavings + insuranceSavings + downtimeSavings + complianceSavings;
    const totalSavings = annualSavings * 5; // 5-year projection
    
    const breakEvenMonths = Math.round((implementationCost / annualSavings) * 12);
    const roi3Year = ((annualSavings * 3 - implementationCost) / implementationCost) * 100;
    const roi5Year = ((totalSavings - implementationCost) / implementationCost) * 100;
    
    const livesProtected = Math.round(incidentsPrevented * 0.15); // Estimated lives saved
    const implementationWeeks = workforce < 100 ? 8 : workforce < 500 ? 12 : workforce < 1000 ? 16 : 20;
    const trainingHours = workforce * 0.5; // 30 minutes per employee
    
    const results = {
      // Core metrics
      implementationCost,
      annualSavings,
      totalSavings,
      breakEvenMonths,
      roi3Year,
      roi5Year,
      accidentReduction,
      
      // Detailed breakdown
      incidentsPrevented,
      incidentSavings,
      monitoringSavings,
      insuranceSavings,
      downtimeSavings,
      complianceSavings,
      
      // Additional metrics
      livesProtected,
      implementationWeeks,
      trainingHours,
      savingsIncrease: 45,
      
      // Current state data for comparison
      currentIncidents,
      currentMonitoringCosts: monitoringCosts,
      currentInsurancePremium: insurancePremium,
      currentAnnualCost: monitoringCosts + insurancePremium + (currentIncidents * incidentCostPerEvent),
      incidentCosts: currentIncidents * incidentCostPerEvent,
      downtimeCosts: downtime * 850,
      complianceFines
    };
    
    setCalculationResults(results);
    setIsCalculating(false);
  };

  const handleSensitivityChange = (adjustedResults) => {
    setSensitivityResults(adjustedResults);
  };

  const scrollToResults = () => {
    const resultsSection = document.getElementById('results-section');
    if (resultsSection) {
      resultsSection?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (calculationResults) {
      setTimeout(scrollToResults, 100);
    }
  }, [calculationResults]);

  return (
    <>
      <Helmet>
        <title>Impact & ROI Calculator - RockGuard AI Mining Safety Platform</title>
        <meta name="description" content="Calculate the financial impact and ROI of implementing RockGuard AI in your mining operation. Get personalized projections for cost savings, safety improvements, and implementation timeline." />
        <meta name="keywords" content="mining ROI calculator, safety investment analysis, mining cost savings, AI implementation ROI, mining safety economics" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary via-primary/95 to-accent py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="text-center max-w-4xl mx-auto">
                <div className="flex items-center justify-center space-x-3 mb-6">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon name="Calculator" size={32} color="white" />
                  </div>
                  <div className="w-16 h-16 bg-secondary/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon name="TrendingUp" size={32} color="white" />
                  </div>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
                  Impact & ROI
                  <span className="block text-secondary">Calculator</span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">
                  Quantify RockGuard AI's value proposition for your mining operation.\n
                  Get personalized projections for cost savings, safety improvements,\n
                  and implementation timeline based on your specific parameters.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    variant="secondary" 
                    size="lg"
                    iconName="Play"
                    iconPosition="left"
                  >
                    Watch Demo Video
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    iconName="FileText"
                    iconPosition="left"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Sample Report
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Calculator Form Section */}
          <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
                  Calculate Your ROI
                </h2>
                <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                  Enter your mining operation details to receive a comprehensive analysis of RockGuard AI's potential impact on your safety metrics and bottom line.
                </p>
              </div>

              <CalculatorForm 
                onCalculate={calculateROI}
                isCalculating={isCalculating}
              />
            </div>
          </section>

          {/* Results Section */}
          {calculationResults && (
            <section id="results-section" className="py-16 lg:py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 lg:px-6">
                <div className="text-center mb-12">
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <Icon name="CheckCircle" size={32} className="text-success" />
                    <h2 className="text-3xl lg:text-4xl font-bold text-primary">
                      Your ROI Analysis
                    </h2>
                  </div>
                  <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                    Based on your operation parameters, here's the projected impact of implementing RockGuard AI.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                    <Button 
                      variant="default"
                      size="lg"
                      iconName="Download"
                      iconPosition="left"
                      onClick={() => setShowExportModal(true)}
                    >
                      Export Report
                    </Button>
                    <Button 
                      variant="outline"
                      size="lg"
                      iconName="Calendar"
                      iconPosition="left"
                    >
                      Schedule Consultation
                    </Button>
                  </div>
                </div>

                <div className="space-y-8">
                  <ResultsOverview results={calculationResults} />
                  <ROIChart results={calculationResults} />
                  <ComparisonTable results={calculationResults} />
                  <SensitivityAnalysis 
                    baseResults={calculationResults}
                    onSensitivityChange={handleSensitivityChange}
                  />
                </div>
              </div>
            </section>
          )}

          {/* Call to Action Section */}
          <section className="py-16 lg:py-24 bg-gradient-to-r from-primary to-accent">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                  Ready to Transform Your Mining Safety?
                </h2>
                <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
                  Join leading mining companies who have already implemented RockGuard AI to protect their workforce and improve their bottom line.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    variant="secondary"
                    size="lg"
                    iconName="Zap"
                    iconPosition="left"
                  >
                    Start Free Trial
                  </Button>
                  <Button 
                    variant="outline"
                    size="lg"
                    iconName="Phone"
                    iconPosition="left"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Contact Sales Team
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Features Grid */}
          <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
                  Why Choose RockGuard AI?
                </h2>
                <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                  Industry-leading AI technology designed specifically for mining safety challenges.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: 'Brain',
                    title: 'Advanced AI Prediction',
                    description: 'Machine learning algorithms trained on geological data to predict safety incidents before they occur.',
                    color: 'text-accent'
                  },
                  {
                    icon: 'Clock',
                    title: 'Real-time Monitoring',
                    description: '24/7 continuous monitoring with instant alerts and automated response protocols.',
                    color: 'text-success'
                  },
                  {
                    icon: 'Shield',
                    title: 'Proven Safety Record',
                    description: '85% average reduction in safety incidents across all implemented mining operations.',
                    color: 'text-primary'
                  },
                  {
                    icon: 'Zap',
                    title: 'Rapid Implementation',
                    description: 'Quick deployment with minimal disruption to ongoing mining operations.',
                    color: 'text-secondary'
                  },
                  {
                    icon: 'Users',
                    title: 'Expert Support',
                    description: 'Dedicated team of mining safety experts and AI specialists for ongoing support.',
                    color: 'text-accent'
                  },
                  {
                    icon: 'Award',
                    title: 'Industry Recognition',
                    description: 'Winner of Smart India Hackathon 2025 and recognized by leading mining associations.',
                    color: 'text-success'
                  }
                ]?.map((feature, index) => (
                  <div key={index} className="bg-white rounded-xl geological-shadow-lg p-6 hover:geological-shadow industrial-transition">
                    <div className={`w-12 h-12 ${feature?.color?.replace('text-', 'bg-')}/10 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon name={feature?.icon} size={24} className={feature?.color} />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3">{feature?.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{feature?.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-primary text-white py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={20} color="white" />
                </div>
                <span className="text-2xl font-bold">RockGuard AI</span>
              </div>
              <p className="text-white/80 mb-6">
                Transforming mining safety through predictive AI technology
              </p>
              <p className="text-white/60 text-sm">
                © {new Date()?.getFullYear()} RockGuard AI. All rights reserved. | Privacy Policy | Terms of Service
              </p>
            </div>
          </div>
        </footer>

        {/* Export Modal */}
        <ExportReport 
          results={calculationResults}
          isVisible={showExportModal}
          onClose={() => setShowExportModal(false)}
        />
      </div>
    </>
  );
};

export default ImpactROICalculator;