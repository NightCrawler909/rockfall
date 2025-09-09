import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const JourneyTimeline = () => {
  const [activePhase, setActivePhase] = useState(0);

  const timelineData = [
    {
      phase: "Problem Discovery",
      date: "January 2025",
      duration: "2 weeks",
      icon: "Search",
      color: "bg-red-500",
      description: "Identified critical gaps in mining safety through extensive research and industry consultation.",
      achievements: [
        "Analyzed 150+ mining accident reports",
        "Interviewed 25 mining safety experts",
        "Identified predictive AI opportunity",
        "Defined core problem statement"
      ],
      challenges: [
        "Limited access to real mining data",
        "Complex geological variables",
        "Industry skepticism about AI"
      ]
    },
    {
      phase: "Ideation & Research",
      date: "February 2025",
      duration: "3 weeks",
      icon: "Lightbulb",
      color: "bg-yellow-500",
      description: "Developed innovative AI-powered solution concept with comprehensive technical research.",
      achievements: [
        "Designed AI architecture framework",
        "Researched geological data patterns",
        "Created initial algorithm concepts",
        "Established team collaboration"
      ],
      challenges: [
        "Balancing accuracy with speed",
        "Handling incomplete datasets",
        "Integrating multiple data sources"
      ]
    },
    {
      phase: "Development Sprint",
      date: "March 2025",
      duration: "4 weeks",
      icon: "Code",
      color: "bg-blue-500",
      description: "Intensive development phase building core AI models and prediction algorithms.",
      achievements: [
        "Built machine learning models",
        "Developed prediction algorithms",
        "Created data processing pipeline",
        "Implemented real-time analysis"
      ],
      challenges: [
        "Model training optimization",
        "Real-time processing demands",
        "Memory and performance limits"
      ]
    },
    {
      phase: "Testing & Validation",
      date: "April 2025",
      duration: "2 weeks",
      icon: "TestTube",
      color: "bg-purple-500",
      description: "Rigorous testing with simulated data and validation of prediction accuracy.",
      achievements: [
        "Achieved 95% prediction accuracy",
        "Validated with historical data",
        "Optimized performance metrics",
        "Conducted stress testing"
      ],
      challenges: [
        "False positive reduction",
        "Edge case handling",
        "Performance under load"
      ]
    },
    {
      phase: "Hackathon Preparation",
      date: "May 2025",
      duration: "1 week",
      icon: "Presentation",
      color: "bg-green-500",
      description: "Final preparations for Smart India Hackathon presentation and demonstration.",
      achievements: [
        "Created compelling presentation",
        "Prepared live demonstrations",
        "Developed pitch strategy",
        "Rehearsed team presentation"
      ],
      challenges: [
        "Time constraints for demo",
        "Technical presentation clarity",
        "Audience engagement strategy"
      ]
    },
    {
      phase: "Hackathon Victory",
      date: "June 2025",
      duration: "3 days",
      icon: "Trophy",
      color: "bg-secondary",
      description: "Successful hackathon participation resulting in first place and industry recognition.",
      achievements: [
        "Won 1st place overall",
        "Received judges\' special recognition",
        "Gained industry partnerships",
        "Media coverage and publicity"
      ],
      challenges: [
        "High-pressure presentation",
        "Technical demonstration risks",
        "Competing against 500+ teams"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Clock" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Development Timeline</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Our Innovation Journey
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            From problem identification to hackathon victory - discover how RockGuard AI evolved from concept to award-winning solution in just 6 months.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData?.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center cursor-pointer industrial-transition ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                onClick={() => setActivePhase(index)}
              >
                {/* Timeline Node */}
                <div className={`absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-4 border-white geological-shadow transform md:-translate-x-1/2 ${item?.color}`}></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                }`}>
                  <div className={`bg-card rounded-xl p-6 geological-shadow industrial-transition ${
                    activePhase === index ? 'ring-2 ring-accent geological-shadow-lg' : 'hover:geological-shadow-lg'
                  }`}>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item?.color}`}>
                          <Icon name={item?.icon} size={20} color="white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-primary">{item?.phase}</h3>
                          <div className="flex items-center space-x-2 text-sm text-text-secondary">
                            <span>{item?.date}</span>
                            <span>•</span>
                            <span>{item?.duration}</span>
                          </div>
                        </div>
                      </div>
                      <Icon 
                        name={activePhase === index ? "ChevronUp" : "ChevronDown"} 
                        size={20} 
                        className="text-text-secondary" 
                      />
                    </div>

                    {/* Description */}
                    <p className="text-text-secondary mb-4">{item?.description}</p>

                    {/* Expandable Content */}
                    {activePhase === index && (
                      <div className="space-y-4 border-t border-border pt-4">
                        {/* Achievements */}
                        <div>
                          <h4 className="text-sm font-semibold text-success mb-2 flex items-center">
                            <Icon name="CheckCircle" size={16} className="mr-2" />
                            Key Achievements
                          </h4>
                          <ul className="space-y-1">
                            {item?.achievements?.map((achievement, idx) => (
                              <li key={idx} className="text-sm text-text-secondary flex items-start">
                                <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Challenges */}
                        <div>
                          <h4 className="text-sm font-semibold text-warning mb-2 flex items-center">
                            <Icon name="AlertTriangle" size={16} className="mr-2" />
                            Challenges Overcome
                          </h4>
                          <ul className="space-y-1">
                            {item?.challenges?.map((challenge, idx) => (
                              <li key={idx} className="text-sm text-text-secondary flex items-start">
                                <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 text-warning flex-shrink-0" />
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Phase Number */}
                <div className={`hidden md:block w-2/12 text-center ${
                  index % 2 === 0 ? 'order-last' : 'order-first'
                }`}>
                  <div className="text-4xl font-bold text-border">
                    {String(index + 1)?.padStart(2, '0')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-muted rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">6</div>
              <div className="text-sm text-text-secondary">Months Development</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-text-secondary">Competing Teams</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-text-secondary">Accuracy Achieved</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2">1st</div>
              <div className="text-sm text-text-secondary">Place Winner</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;