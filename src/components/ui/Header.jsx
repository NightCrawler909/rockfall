import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const primaryNavItems = [
    { name: 'Home', path: '/homepage-ai-mining-safety-platform', icon: 'Home' },
    { name: 'Solutions', path: '/solution-deep-dive-ai-technology-showcase', icon: 'Zap' },
    { name: 'Demo', path: '/interactive-dashboard-demo', icon: 'Monitor' },
    { name: 'ROI Calculator', path: '/impact-roi-calculator', icon: 'Calculator' },
    { name: 'Technology', path: '/technology-architecture-technical-foundation', icon: 'Cpu' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border geological-shadow">
      <div className="w-full">
        <div className="w-full flex items-center h-16 px-4 lg:px-6">
          {/* Logo left */}
          <Link 
            to="/homepage-ai-mining-safety-platform" 
            className="flex items-center space-x-3 industrial-transition hover:opacity-80 mr-6"
            onClick={closeMobileMenu}
          >
            <div className="relative">
              <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
                <Icon name="Shield" size={24} color="white" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full flex items-center justify-center">
                <Icon name="Zap" size={10} color="white" strokeWidth={3} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary tracking-tight">RockGuard</span>
              <span className="text-xs font-medium text-accent -mt-1">AI</span>
            </div>
          </Link>

          {/* Centered Navigation */}
          <div className="flex-1 flex justify-center">
            <nav className="hidden lg:flex items-center space-x-1">
              {primaryNavItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium industrial-transition ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-text-secondary hover:text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.name}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact button and Auth rightmost */}
          <div className="hidden lg:flex items-center space-x-3 ml-6">
            {/* Desktop CTA: Only Contact, no Request Demo */}
            <Button variant="outline" size="sm">
              <Icon name="Phone" size={16} className="mr-2" />
              Contact
            </Button>

            {/* Auth Buttons rightmost */}
            <div className="flex items-center">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="default" size="sm">Sign In</Button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted industrial-transition"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border">
            <div className="px-4 py-4 space-y-2">
              {primaryNavItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={closeMobileMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium industrial-transition ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-text-secondary hover:text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.name}</span>
                </Link>
              ))}
              
              <div className="border-t border-border pt-4 mt-4 space-y-2">
                <Button variant="outline" fullWidth>
                  <Icon name="Phone" size={16} className="mr-2" />
                  Contact Sales
                </Button>
                <Button variant="default" fullWidth className="bg-secondary hover:bg-secondary/90">
                  <Icon name="Play" size={16} className="mr-2" />
                  Request Demo
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}
    </header>
  );
};

export default Header;