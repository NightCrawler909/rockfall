import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PostHackathonDevelopments = () => {
  const partnerships = [
    {
      company: "Coal India Limited",
      type: "Government Partnership",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop",
      description: "Strategic partnership for pilot implementation across 15 mining sites",
      status: "Active",
      value: "₹50 Crore",
      timeline: "2025-2027",
      benefits: [
        "Access to real-world mining data",
        "Large-scale deployment opportunity",
        "Government backing and support"
      ]
    },
    {
      company: "Tata Steel",
      type: "Industry Partnership",
      logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=200&fit=crop",
      description: "Technology integration and validation partnership",
      status: "In Progress",
      value: "₹25 Crore",
      timeline: "2025-2026",
      benefits: [
        "Industrial validation testing",
        "Technology refinement feedback",
        "Market credibility enhancement"
      ]
    },
    {
      company: "IIT Delhi Research Lab",
      type: "Academic Partnership",
      logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=200&h=200&fit=crop",
      description: "Ongoing research collaboration and algorithm enhancement",
      status: "Active",
      value: "₹10 Crore",
      timeline: "2025-2028",
      benefits: [
        "Continuous research support",
        "Access to academic resources",
        "Publication opportunities"
      ]
    }
  ];

  const developments = [
    {
      title: "Enhanced AI Models",
      description: "Improved prediction accuracy from 95% to 97.5% through advanced deep learning techniques",
      icon: "Brain",
      progress: 85,
      timeline: "Q2 2025",
      details: [
        "Implemented transformer-based architecture",
        "Enhanced geological pattern recognition",
        "Reduced false positive rate by 40%"
      ]
    },
    {
      title: "Mobile Application",
      description: "Native mobile app for field workers with offline capabilities and real-time alerts",
      icon: "Smartphone",
      progress: 70,
      timeline: "Q3 2025",
      details: [
        "iOS and Android compatibility",
        "Offline data synchronization",
        "Push notification system"
      ]
    },
    {
      title: "IoT Integration",
      description: "Seamless integration with mining equipment sensors and monitoring systems",
      icon: "Wifi",
      progress: 60,
      timeline: "Q4 2025",
      details: [
        "Real-time sensor data processing",
        "Equipment health monitoring",
        "Predictive maintenance alerts"
      ]
    },
    {
      title: "Regulatory Compliance",
      description: "Alignment with international mining safety standards and certification processes",
      icon: "Shield",
      progress: 90,
      timeline: "Q1 2025",
      details: [
        "ISO 45001 compliance framework",
        "MSHA standard alignment",
        "Audit trail capabilities"
      ]
    }
  ];

  const recognitions = [
    {
      award: "National Innovation Award 2025",
      organization: "Department of Science & Technology",
      date: "August 2025",
      description: "Recognized for outstanding contribution to mining safety technology",
      icon: "Award",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      award: "Best AI Application in Mining",
      organization: "Mining Technology Excellence Awards",
      date: "September 2025",
      description: "Industry recognition for innovative AI implementation",
      icon: "Trophy",
      image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      award: "Social Impact Technology Award",
      organization: "Tech for Good Foundation",
      date: "October 2025",
      description: "Acknowledged for potential to save lives and improve worker safety",
      icon: "Heart",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  const mediaHighlights = [
    {
      publication: "The Economic Times",
      headline: "IIT Students Develop AI Solution to Prevent Mining Accidents",
      date: "July 15, 2025",
      type: "News Article",
      reach: "2.5M readers"
    },
    {
      publication: "Mining Weekly",
      headline: "RockGuard AI: The Future of Mining Safety Technology",
      date: "August 3, 2025",
      type: "Feature Story",
      reach: "500K industry professionals"
    },
    {
      publication: "TechCrunch India",
      headline: "Hackathon Winners Secure ₹85 Crore in Partnerships",
      date: "August 20, 2025",
      type: "Tech News",
      reach: "1.8M tech enthusiasts"
    }
  ];

  const futureRoadmap = [
    {
      phase: "Phase 1: Pilot Deployment",
      timeline: "Q1-Q2 2026",
      objectives: [
        "Deploy at 5 mining sites",
        "Validate real-world performance",
        "Gather operational feedback"
      ]
    },
    {
      phase: "Phase 2: Scale Implementation",
      timeline: "Q3-Q4 2026",
      objectives: [
        "Expand to 50+ mining sites",
        "International market entry",
        "Platform optimization"
      ]
    },
    {
      phase: "Phase 3: Global Expansion",
      timeline: "2027-2028",
      objectives: [
        "Enter 10+ countries",
        "Achieve 1000+ installations",
        "IPO preparation"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Rocket" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Post-Hackathon Success</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            From Victory to Real-World Impact
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover how hackathon success translated into industry partnerships, continuous innovation, and the journey toward transforming mining safety globally.
          </p>
        </div>

        {/* Key Partnerships */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Strategic Partnerships</h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {partnerships?.map((partnership, index) => (
              <div key={index} className="bg-card rounded-xl p-6 geological-shadow hover:geological-shadow-lg industrial-transition">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                    <Image 
                      src={partnership?.logo}
                      alt={partnership?.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary">{partnership?.company}</h4>
                    <span className="text-sm text-accent font-medium">{partnership?.type}</span>
                  </div>
                </div>

                <p className="text-text-secondary mb-4">{partnership?.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-text-secondary">Value</div>
                    <div className="text-lg font-bold text-success">{partnership?.value}</div>
                  </div>
                  <div>
                    <div className="text-sm text-text-secondary">Timeline</div>
                    <div className="text-lg font-bold text-primary">{partnership?.timeline}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    partnership?.status === 'Active' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                  }`}>
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      partnership?.status === 'Active' ? 'bg-success' : 'bg-warning'
                    }`}></div>
                    {partnership?.status}
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-primary mb-2">Key Benefits</h5>
                  <ul className="space-y-1">
                    {partnership?.benefits?.map((benefit, idx) => (
                      <li key={idx} className="text-sm text-text-secondary flex items-start">
                        <Icon name="CheckCircle" size={14} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ongoing Developments */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Ongoing Developments</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {developments?.map((dev, index) => (
              <div key={index} className="bg-card rounded-xl p-6 geological-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Icon name={dev?.icon} size={24} className="text-accent" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary">{dev?.title}</h4>
                      <p className="text-sm text-text-secondary">{dev?.timeline}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-accent">{dev?.progress}%</div>
                    <div className="text-xs text-text-secondary">Complete</div>
                  </div>
                </div>

                <p className="text-text-secondary mb-4">{dev?.description}</p>

                <div className="w-full bg-border rounded-full h-2 mb-4">
                  <div 
                    className="bg-accent h-2 rounded-full industrial-transition" 
                    style={{width: `${dev?.progress}%`}}
                  ></div>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-primary mb-2">Development Details</h5>
                  <ul className="space-y-1">
                    {dev?.details?.map((detail, idx) => (
                      <li key={idx} className="text-sm text-text-secondary flex items-start">
                        <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 text-accent flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Awards & Recognition</h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {recognitions?.map((recognition, index) => (
              <div key={index} className="bg-card rounded-xl overflow-hidden geological-shadow hover:geological-shadow-lg industrial-transition">
                <div className="aspect-video relative">
                  <Image 
                    src={recognition?.image}
                    alt={recognition?.award}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-2 text-white mb-2">
                      <Icon name={recognition?.icon} size={20} className="text-secondary" />
                      <span className="text-sm font-medium">{recognition?.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-primary mb-2">{recognition?.award}</h4>
                  <p className="text-sm text-accent font-medium mb-2">{recognition?.organization}</p>
                  <p className="text-text-secondary text-sm">{recognition?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Coverage */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Media Coverage</h3>
          
          <div className="bg-card rounded-2xl p-8 geological-shadow">
            <div className="space-y-6">
              {mediaHighlights?.map((media, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted industrial-transition">
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary mb-1">{media?.headline}</h4>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className="font-medium text-accent">{media?.publication}</span>
                      <span>•</span>
                      <span>{media?.date}</span>
                      <span>•</span>
                      <span>{media?.type}</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-lg font-bold text-primary">{media?.reach}</div>
                    <div className="text-xs text-text-secondary">Reach</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Future Roadmap */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Future Roadmap</h3>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>
            
            <div className="space-y-8">
              {futureRoadmap?.map((phase, index) => (
                <div key={index} className="relative flex items-start">
                  <div className="absolute left-6 w-4 h-4 bg-accent rounded-full border-4 border-white geological-shadow"></div>
                  
                  <div className="ml-16 bg-card rounded-xl p-6 geological-shadow flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold text-primary">{phase?.phase}</h4>
                      <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                        {phase?.timeline}
                      </span>
                    </div>
                    
                    <ul className="space-y-2">
                      {phase?.objectives?.map((objective, idx) => (
                        <li key={idx} className="flex items-start text-text-secondary">
                          <Icon name="Target" size={16} className="mr-2 mt-0.5 text-accent flex-shrink-0" />
                          {objective}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-center text-white">
          <Icon name="Rocket" size={48} className="text-secondary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Join Our Innovation Journey</h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Be part of the mining safety revolution. Partner with us to implement RockGuard AI in your operations and contribute to a safer mining future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              iconName="Handshake"
              iconPosition="left"
            >
              Explore Partnership
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              iconName="Download"
              iconPosition="left"
              className="border-white/30 text-white hover:bg-white/10"
            >
              Download Brochure
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PostHackathonDevelopments;