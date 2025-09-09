import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      category: 'Main',
      items: [
        { name: 'Home', path: '/homepage-ai-mining-safety-platform', icon: 'Home', description: 'AI Mining Safety Platform' },
        { name: 'Solutions', path: '/solution-deep-dive-ai-technology-showcase', icon: 'Zap', description: 'Deep Dive Technology' },
        { name: 'Demo', path: '/interactive-dashboard-demo', icon: 'Monitor', description: 'Interactive Dashboard' },
        { name: 'ROI Calculator', path: '/impact-roi-calculator', icon: 'Calculator', description: 'Impact & ROI Analysis' },
      ]
    },
    {
      category: 'Technical',
      items: [
        { name: 'Architecture', path: '/technology-architecture-technical-foundation', icon: 'Cpu', description: 'Technical Foundation' },
        { name: 'Innovation', path: '/smart-india-hackathon-journey-innovation-showcase', icon: 'Award', description: 'Hackathon Journey' },
      ]
    }
  ];

  const isActivePath = (path) => location?.pathname === path;
  const shouldShowExpanded = !isCollapsed || isHovered;

  return (
    <>
      <aside 
        className={`fixed left-0 top-16 bottom-0 z-40 bg-white border-r border-border geological-shadow industrial-transition ${
          shouldShowExpanded ? 'w-64' : 'w-16'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {shouldShowExpanded && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 mining-gradient rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={16} color="white" strokeWidth={2.5} />
                </div>
                <span className="font-semibold text-primary">Navigation</span>
              </div>
            )}
            
            {onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                className={`p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted industrial-transition ${
                  !shouldShowExpanded ? 'mx-auto' : ''
                }`}
              >
                <Icon 
                  name={isCollapsed ? "ChevronRight" : "ChevronLeft"} 
                  size={16} 
                />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-6">
              {navigationItems?.map((section) => (
                <div key={section?.category}>
                  {shouldShowExpanded && (
                    <div className="px-4 mb-2">
                      <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                        {section?.category}
                      </h3>
                    </div>
                  )}
                  
                  <div className="space-y-1 px-2">
                    {section?.items?.map((item) => (
                      <Link
                        key={item?.path}
                        to={item?.path}
                        className={`group flex items-center rounded-lg industrial-transition ${
                          shouldShowExpanded ? 'px-3 py-2' : 'px-3 py-3 justify-center'
                        } ${
                          isActivePath(item?.path)
                            ? 'bg-primary text-primary-foreground'
                            : 'text-text-secondary hover:text-primary hover:bg-muted'
                        }`}
                        title={!shouldShowExpanded ? `${item?.name} - ${item?.description}` : ''}
                      >
                        <Icon 
                          name={item?.icon} 
                          size={18} 
                          className={`${shouldShowExpanded ? 'mr-3' : ''} ${
                            isActivePath(item?.path) ? 'text-primary-foreground' : ''
                          }`}
                        />
                        
                        {shouldShowExpanded && (
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium truncate">
                              {item?.name}
                            </div>
                            <div className={`text-xs truncate ${
                              isActivePath(item?.path) 
                                ? 'text-primary-foreground/80' 
                                : 'text-text-secondary group-hover:text-primary/80'
                            }`}>
                              {item?.description}
                            </div>
                          </div>
                        )}
                        
                        {isActivePath(item?.path) && (
                          <div className={`w-1 h-6 bg-secondary rounded-full ${
                            shouldShowExpanded ? 'ml-2' : 'absolute right-1'
                          }`} />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          {/* Sidebar Footer */}
          <div className="border-t border-border p-4">
            {shouldShowExpanded ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle" size={16} color="white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-primary">System Status</div>
                    <div className="text-xs text-success">All Systems Operational</div>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" fullWidth>
                  <Icon name="HelpCircle" size={16} className="mr-2" />
                  Help & Support
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3">
                <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center" title="All Systems Operational">
                  <Icon name="CheckCircle" size={16} color="white" />
                </div>
                <button 
                  className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted industrial-transition"
                  title="Help & Support"
                >
                  <Icon name="HelpCircle" size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
      {/* Main content offset */}
      <div className={`${shouldShowExpanded ? 'ml-64' : 'ml-16'} industrial-transition`}>
        {/* This div ensures proper spacing for main content */}
      </div>
    </>
  );
};

export default Sidebar;