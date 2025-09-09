import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      position: "Chief Safety Officer",
      company: "Global Mining Corp",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `RockGuard AI has revolutionized our safety protocols. The 72-hour prediction capability has prevented three major incidents in the past six months alone. The ROI is undeniable - we've reduced safety-related costs by 45% while protecting our workforce like never before.`,
      rating: 5,
      metrics: {
        incidents: "3 prevented",
        savings: "45% cost reduction",
        implementation: "2 weeks"
      }
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      position: "Operations Director",
      company: "Mountain Peak Mining",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: `The integration was seamless and the results immediate. Our team now has confidence in their daily operations knowing that AI is constantly monitoring geological conditions. The real-time alerts have become an essential part of our safety infrastructure.`,
      rating: 5,
      metrics: {
        uptime: "99.9% system",
        alerts: "24/7 monitoring",
        accuracy: "98.7% prediction"
      }
    },
    {
      id: 3,
      name: "Dr. James Chen",
      position: "Geological Engineer",
      company: "Advanced Mining Solutions",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `From a technical perspective, RockGuard AI represents the cutting edge of predictive analytics in mining. The machine learning algorithms are sophisticated yet the interface remains intuitive for our field teams. It's exactly what the industry needed.`,
      rating: 5,
      metrics: {
        accuracy: "99.2% rate",
        processing: "< 5 seconds",
        integration: "50+ APIs"
      }
    }
  ];

  const academicEndorsements = [
    {
      institution: "MIT Mining Engineering",
      endorser: "Prof. Dr. Elena Vasquez",
      quote: "Groundbreaking application of AI in geological risk assessment",
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop"
    },
    {
      institution: "Stanford AI Research Lab",
      endorser: "Dr. Robert Kim",
      quote: "Exceptional implementation of predictive machine learning",
      logo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&h=100&fit=crop"
    },
    {
      institution: "Carnegie Mellon University",
      endorser: "Prof. Dr. Maria Santos",
      quote: "Revolutionary approach to mining safety technology",
      logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=100&h=100&fit=crop"
    }
  ];

  const awards = [
    {
      title: "Smart India Hackathon 2025",
      category: "Winner - AI Innovation",
      description: "First place in AI-powered safety solutions category",
      icon: "Award",
      color: "text-yellow-500"
    },
    {
      title: "Mining Technology Excellence",
      category: "Innovation Award 2024",
      description: "Recognized for breakthrough in predictive safety",
      icon: "Trophy",
      color: "text-blue-500"
    },
    {
      title: "Safety Innovation Summit",
      category: "Best AI Application",
      description: "Outstanding contribution to workplace safety",
      icon: "Shield",
      color: "text-green-500"
    }
  ];

  const mediaLogos = [
    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop",
    "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=120&h=60&fit=crop",
    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop",
    "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=120&h=60&fit=crop"
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 geological-shadow">
            <Icon name="Users" size={16} className="text-accent" />
            <span className="text-sm font-medium text-text-secondary">Industry Recognition</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Trusted by Mining Leaders Worldwide
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            From mining executives to academic researchers, industry leaders recognize RockGuard AI as the future of mining safety technology.
          </p>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {testimonials?.map((testimonial, index) => (
              <div
                key={testimonial?.id}
                className={`bg-white rounded-2xl p-8 geological-shadow border-2 transition-all duration-300 cursor-pointer ${
                  activeTestimonial === index
                    ? 'border-accent geological-shadow-lg transform -translate-y-2'
                    : 'border-border hover:border-accent/30 hover:geological-shadow-lg'
                }`}
                onClick={() => setActiveTestimonial(index)}
              >
                {/* Rating */}
                <div className="flex space-x-1 mb-6">
                  {[...Array(testimonial?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-yellow-500 fill-current" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-text-secondary leading-relaxed mb-6 italic">
                  "{testimonial?.content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center space-x-4 mb-6">
                  <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-primary">{testimonial?.name}</div>
                    <div className="text-sm text-text-secondary">{testimonial?.position}</div>
                    <div className="text-sm text-accent font-medium">{testimonial?.company}</div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                  {Object.entries(testimonial?.metrics)?.map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-sm font-bold text-primary">{value}</div>
                      <div className="text-xs text-text-secondary capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial Navigation */}
          <div className="flex justify-center space-x-2">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeTestimonial === index ? 'bg-accent w-8' : 'bg-border hover:bg-accent/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Academic Endorsements */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">Academic Recognition</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {academicEndorsements?.map((endorsement, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 geological-shadow border border-border text-center">
                <Image
                  src={endorsement?.logo}
                  alt={endorsement?.institution}
                  className="w-16 h-16 rounded-full mx-auto mb-6 object-cover"
                />
                
                <h4 className="font-bold text-primary mb-2">{endorsement?.institution}</h4>
                <p className="text-sm text-text-secondary mb-4">{endorsement?.endorser}</p>
                
                <blockquote className="text-accent font-medium italic">
                  "{endorsement?.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">Awards & Recognition</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {awards?.map((award, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 geological-shadow border border-border text-center group hover:geological-shadow-lg transition-all duration-300">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                  award?.color === 'text-yellow-500' ? 'bg-yellow-50' :
                  award?.color === 'text-blue-500'? 'bg-blue-50' : 'bg-green-50'
                }`}>
                  <Icon name={award?.icon} size={32} className={award?.color} />
                </div>
                
                <h4 className="font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {award?.title}
                </h4>
                <p className="text-sm text-accent font-medium mb-4">{award?.category}</p>
                <p className="text-text-secondary">{award?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Media Coverage */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 geological-shadow border border-border">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">Featured In</h3>
            <p className="text-text-secondary">Leading industry publications and media outlets</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {mediaLogos?.map((logo, index) => (
              <div key={index} className="text-center">
                <Image
                  src={logo}
                  alt={`Media outlet ${index + 1}`}
                  className="h-12 mx-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12 pt-8 border-t border-border">
            <h4 className="text-2xl font-bold text-primary mb-4">
              Join Industry Leaders Using RockGuard AI
            </h4>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              Experience the same breakthrough technology that's transforming mining safety operations worldwide.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2">
                <Icon name="Play" size={20} />
                <span>Request Demo</span>
              </button>
              <button className="border border-border text-primary px-8 py-4 rounded-xl font-semibold hover:bg-muted transition-colors flex items-center justify-center space-x-2">
                <Icon name="Download" size={20} />
                <span>Download Case Studies</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;