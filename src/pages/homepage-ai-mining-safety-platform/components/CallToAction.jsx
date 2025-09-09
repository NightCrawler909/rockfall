import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CallToAction = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const quickActions = [
    {
      title: 'Interactive Demo',
      description: 'Experience RockGuard AI dashboard with live data simulation',
      icon: 'Monitor',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      link: '/interactive-dashboard-demo',
      cta: 'Launch Demo'
    },
    {
      title: 'ROI Calculator',
      description: 'Calculate potential savings for your mining operation',
      icon: 'Calculator',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      link: '/impact-roi-calculator',
      cta: 'Calculate ROI'
    },
    {
      title: 'Technology Deep Dive',
      description: 'Explore the AI algorithms and technical architecture',
      icon: 'Cpu',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      link: '/solution-deep-dive-ai-technology-showcase',
      cta: 'Learn More'
    }
  ];

  const contactOptions = [
    {
      type: 'Enterprise Sales',
      description: 'Discuss implementation for large mining operations',
      icon: 'Building',
      contact: 'enterprise@rockguard.ai'
    },
    {
      type: 'Technical Support',
      description: 'Get help with integration and technical questions',
      icon: 'Headphones',
      contact: 'support@rockguard.ai'
    },
    {
      type: 'Partnership',
      description: 'Explore collaboration and partnership opportunities',
      icon: 'Handshake',
      contact: 'partners@rockguard.ai'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-accent">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Main CTA Section */}
        <div className="text-center text-white mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <Icon name="Rocket" size={16} className="text-secondary" />
            <span className="text-sm font-medium">Ready to Transform Your Mining Safety?</span>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
            Start Protecting Lives
            <span className="block text-secondary">Today</span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto mb-12 leading-relaxed">
            Join mining operations worldwide that have already prevented thousands of accidents and saved millions in costs with RockGuard AI.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col lg:flex-row gap-6 justify-center mb-16">
            <Link to="/interactive-dashboard-demo">
              <Button 
                variant="default" 
                size="xl" 
                className="bg-secondary hover:bg-secondary/90 text-white font-bold px-12 py-6 rounded-2xl text-lg"
                iconName="Play"
                iconPosition="left"
                fullWidth
              >
                Request Live Demo
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              size="xl" 
              className="border-2 border-white/30 text-white hover:bg-white/10 font-bold px-12 py-6 rounded-2xl text-lg"
              iconName="Phone"
              iconPosition="left"
              fullWidth
            >
              Schedule Consultation
            </Button>
          </div>

          {/* Email Signup */}
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                className="flex-1 bg-white/10 border-white/30 text-white placeholder-white/60"
                required
              />
              <Button
                type="submit"
                variant="default"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
                iconName={isSubmitted ? "Check" : "Send"}
                disabled={isSubmitted}
              >
                {isSubmitted ? 'Sent!' : 'Get Updates'}
              </Button>
            </form>
            
            {isSubmitted && (
              <p className="text-secondary mt-4 font-medium">
                Thank you! We'll keep you updated on RockGuard AI developments.
              </p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {quickActions?.map((action, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${action?.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={action?.icon} size={28} className={action?.color} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-secondary transition-colors">
                {action?.title}
              </h3>
              
              <p className="text-white/80 mb-6 leading-relaxed">
                {action?.description}
              </p>
              
              <Link to={action?.link}>
                <button className="bg-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors flex items-center space-x-2 group">
                  <span>{action?.cta}</span>
                  <Icon name="ArrowRight" size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* Contact Options */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Get in Touch
            </h3>
            <p className="text-xl text-white/80">
              Our team is ready to help you implement RockGuard AI
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {contactOptions?.map((option, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon name={option?.icon} size={28} className="text-white" />
                </div>
                
                <h4 className="text-xl font-bold text-white mb-3">
                  {option?.type}
                </h4>
                
                <p className="text-white/80 mb-4 leading-relaxed">
                  {option?.description}
                </p>
                
                <a 
                  href={`mailto:${option?.contact}`}
                  className="inline-flex items-center space-x-2 text-secondary hover:text-secondary/80 font-medium transition-colors"
                >
                  <Icon name="Mail" size={16} />
                  <span>{option?.contact}</span>
                </a>
              </div>
            ))}
          </div>

          {/* Additional Contact Info */}
          <div className="mt-12 pt-8 border-t border-white/20 text-center">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-bold text-white mb-2">Emergency Support</h5>
                <p className="text-white/80">24/7 technical assistance for critical situations</p>
                <a href="tel:+1-800-ROCKGUARD" className="text-secondary hover:text-secondary/80 font-medium">
                  +1-800-ROCKGUARD
                </a>
              </div>
              
              <div>
                <h5 className="font-bold text-white mb-2">Implementation Timeline</h5>
                <p className="text-white/80">Most deployments complete within 2-4 weeks</p>
                <span className="text-secondary font-medium">Fast-track available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-12 text-white/60">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={20} />
              <span>Industry Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={20} />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={20} />
              <span>50K+ Lives Protected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;