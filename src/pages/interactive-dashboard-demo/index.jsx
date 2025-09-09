import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

// Import all components
import RoleSelector from './components/RoleSelector';
import GeologicalRiskMap from './components/GeologicalRiskMap';
import SensorDataStream from './components/SensorDataStream';
import AlertSystem from './components/AlertSystem';
import PerformanceMetrics from './components/PerformanceMetrics';
import SidebarPanels from './components/SidebarPanels';
import GuidedTour from './components/GuidedTour';

const InteractiveDashboardDemo = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedSite, setSelectedSite] = useState('northridge-mine');
  const [selectedRiskArea, setSelectedRiskArea] = useState(null);
  const [showTour, setShowTour] = useState(false);
  const [dashboardView, setDashboardView] = useState('overview');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const mineSites = [
    { value: 'northridge-mine', label: 'Northridge Mine - Colorado' },
    { value: 'copper-canyon', label: 'Copper Canyon - Arizona' },
    { value: 'iron-peak', label: 'Iron Peak - Nevada' },
    { value: 'gold-valley', label: 'Gold Valley - California' }
  ];

  const dashboardViews = [
    { id: 'overview', name: 'Overview', icon: 'LayoutDashboard' },
    { id: 'monitoring', name: 'Live Monitoring', icon: 'Monitor' },
    { id: 'analytics', name: 'Analytics', icon: 'BarChart3' },
    { id: 'alerts', name: 'Alert Center', icon: 'Bell' }
  ];

  useEffect(() => {
    // Auto-start tour for new users
    const hasSeenTour = localStorage.getItem('rockguard-demo-tour');
    if (!hasSeenTour && selectedRole) {
      setShowTour(true);
    }
  }, [selectedRole]);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  const handleContinue = () => {
    if (selectedRole) {
      // Role is already selected, continue to dashboard
    }
  };

  const handleRiskAreaClick = (area) => {
    setSelectedRiskArea(area);
  };

  const handleAlertAction = (alertId, action) => {
    console.log(`Alert ${alertId}: ${action}`);
    // Handle alert actions
  };

  const handleTourComplete = () => {
    setShowTour(false);
    localStorage.setItem('rockguard-demo-tour', 'completed');
  };

  const handleTourSkip = () => {
    setShowTour(false);
    localStorage.setItem('rockguard-demo-tour', 'skipped');
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const startTour = () => {
    setShowTour(true);
  };

  // Show role selector if no role is selected
  if (!selectedRole) {
    return (
      <>
        <Helmet>
          <title>Interactive Dashboard Demo - RockGuard AI Mining Safety Platform</title>
          <meta name="description" content="Experience RockGuard AI's monitoring interface through role-based access with realistic geological data and mining scenarios." />
        </Helmet>
        <RoleSelector
          selectedRole={selectedRole}
          onRoleSelect={handleRoleSelect}
          onContinue={handleContinue}
        />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dashboard Demo - {selectedRole?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase())} View - RockGuard AI</title>
        <meta name="description" content="Interactive mining safety dashboard with real-time monitoring, predictive analytics, and intelligent alert systems." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className={`pt-16 ${isFullscreen ? 'fixed inset-0 z-40 bg-background' : ''}`}>
          {/* Dashboard Header */}
          <div className="bg-card border-b border-border geological-shadow">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 mining-gradient rounded-xl flex items-center justify-center">
                      <Icon name="Monitor" size={24} color="white" strokeWidth={2} />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-primary">
                        RockGuard AI Dashboard
                      </h1>
                      <p className="text-text-secondary">
                        {selectedRole?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase())} View
                      </p>
                    </div>
                  </div>

                  <div className="w-px h-12 bg-border" />

                  <div className="flex items-center space-x-3">
                    <Select
                      value={selectedSite}
                      onChange={setSelectedSite}
                      options={mineSites}
                      className="min-w-48"
                    />
                    <Button variant="outline" size="sm" onClick={startTour}>
                      <Icon name="HelpCircle" size={16} className="mr-2" />
                      Start Tour
                    </Button>
                    <Button variant="outline" size="sm" onClick={toggleFullscreen}>
                      <Icon name={isFullscreen ? "Minimize2" : "Maximize2"} size={16} className="mr-2" />
                      {isFullscreen ? 'Exit' : 'Fullscreen'}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 text-sm text-success">
                    <div className="w-2 h-2 bg-success rounded-full predictive-pulse" />
                    <span>System Online</span>
                  </div>
                  <div className="text-sm text-text-secondary">
                    Last Update: {new Date()?.toLocaleTimeString()}
                  </div>
                </div>
              </div>

              {/* Dashboard Navigation */}
              <div className="flex items-center space-x-2">
                {dashboardViews?.map((view) => (
                  <button
                    key={view?.id}
                    onClick={() => setDashboardView(view?.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium industrial-transition ${
                      dashboardView === view?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-text-secondary hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    <Icon name={view?.icon} size={16} />
                    <span>{view?.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-6">
            {dashboardView === 'overview' && (
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div id="geological-risk-map">
                    <GeologicalRiskMap
                      selectedSite={selectedSite}
                      onRiskAreaClick={handleRiskAreaClick}
                    />
                  </div>
                  <div id="sensor-data-stream">
                    <SensorDataStream selectedRole={selectedRole} />
                  </div>
                </div>
                <div className="space-y-6">
                  <div id="sidebar-panels">
                    <SidebarPanels
                      selectedRole={selectedRole}
                      selectedSite={selectedSite}
                    />
                  </div>
                </div>
              </div>
            )}

            {dashboardView === 'monitoring' && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div id="geological-risk-map">
                  <GeologicalRiskMap
                    selectedSite={selectedSite}
                    onRiskAreaClick={handleRiskAreaClick}
                  />
                </div>
                <div id="sensor-data-stream">
                  <SensorDataStream selectedRole={selectedRole} />
                </div>
              </div>
            )}

            {dashboardView === 'analytics' && (
              <div id="performance-metrics">
                <PerformanceMetrics selectedRole={selectedRole} />
              </div>
            )}

            {dashboardView === 'alerts' && (
              <div id="alert-system">
                <AlertSystem
                  selectedRole={selectedRole}
                  onAlertAction={handleAlertAction}
                />
              </div>
            )}
          </div>

          {/* Risk Area Details Modal */}
          {selectedRiskArea && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-card border border-border rounded-xl geological-shadow-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon name="AlertTriangle" size={24} className="text-warning" />
                      <div>
                        <h3 className="text-xl font-semibold text-primary">
                          {selectedRiskArea?.name}
                        </h3>
                        <p className="text-text-secondary">Risk Area Analysis</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedRiskArea(null)}
                      className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted industrial-transition"
                    >
                      <Icon name="X" size={20} />
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Risk Assessment</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Risk Level:</span>
                          <span className={`font-semibold ${
                            selectedRiskArea?.level === 'critical' ? 'text-error' :
                            selectedRiskArea?.level === 'high' ? 'text-warning' :
                            selectedRiskArea?.level === 'medium'? 'text-secondary' : 'text-success'
                          }`}>
                            {selectedRiskArea?.level?.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Confidence:</span>
                          <span className="font-semibold text-primary">{selectedRiskArea?.confidence}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Time to Event:</span>
                          <span className="font-semibold text-primary">{selectedRiskArea?.timeToEvent}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-3">Location Details</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Coordinates:</span>
                          <span className="font-semibold text-primary">{selectedRiskArea?.x}%, {selectedRiskArea?.y}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Depth:</span>
                          <span className="font-semibold text-primary">450m</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-text-secondary">Area Size:</span>
                          <span className="font-semibold text-primary">{selectedRiskArea?.size * 10}m²</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-primary mb-3">AI Prediction Analysis</h4>
                    <p className="text-text-secondary leading-relaxed">
                      {selectedRiskArea?.prediction}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 pt-4 border-t border-border">
                    <Button variant="default" className="bg-error hover:bg-error/90">
                      <Icon name="AlertCircle" size={16} className="mr-2" />
                      Trigger Alert
                    </Button>
                    <Button variant="outline">
                      <Icon name="Eye" size={16} className="mr-2" />
                      Monitor Closely
                    </Button>
                    <Button variant="outline">
                      <Icon name="FileText" size={16} className="mr-2" />
                      Generate Report
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Guided Tour */}
        <GuidedTour
          isActive={showTour}
          onComplete={handleTourComplete}
          onSkip={handleTourSkip}
        />
      </div>
    </>
  );
};

export default InteractiveDashboardDemo;