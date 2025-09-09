import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HackathonHighlights = () => {
  const [activeHighlight, setActiveHighlight] = useState(0);

  const judgingCriteria = [
    {
      criterion: "Innovation & Creativity",
      score: 98,
      maxScore: 100,
      feedback: "Exceptional use of AI for predictive mining safety. Novel approach to geological risk assessment.",
      icon: "Lightbulb",
      color: "text-yellow-500"
    },
    {
      criterion: "Technical Feasibility",
      score: 95,
      maxScore: 100,
      feedback: "Robust technical architecture with proven algorithms. Scalable and implementable solution.",
      icon: "Cpu",
      color: "text-blue-500"
    },
    {
      criterion: "Social Impact",
      score: 97,
      maxScore: 100,
      feedback: "Significant potential to save lives and improve mining safety across the industry.",
      icon: "Heart",
      color: "text-red-500"
    },
    {
      criterion: "Scalability Potential",
      score: 94,
      maxScore: 100,
      feedback: "Well-designed for deployment across various mining operations and geographical regions.",
      icon: "TrendingUp",
      color: "text-green-500"
    },
    {
      criterion: "Presentation Quality",
      score: 96,
      maxScore: 100,
      feedback: "Clear, compelling presentation with excellent demonstration of technical capabilities.",
      icon: "Presentation",
      color: "text-purple-500"
    }
  ];

  const competitionHighlights = [
    {
      title: "Opening Ceremony",
      description: "Kicked off the 48-hour innovation marathon with 500+ teams from across India",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
      timestamp: "Day 1 - 9:00 AM",
      achievements: [
        "Registered as Team RockGuard AI",
        "Received problem statement",
        "Initial team strategy session"
      ]
    },
    {
      title: "Development Sprint",
      description: "Intensive 36-hour coding and development phase with continuous progress tracking",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
      timestamp: "Day 1-2 - Continuous",
      achievements: [
        "Built core AI algorithms",
        "Developed web platform",
        "Integrated real-time dashboard",
        "Achieved 95% accuracy milestone"
      ]
    },
    {
      title: "Presentation Day",
      description: "Final presentations to expert judges panel with live demonstrations",
      image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800",
      timestamp: "Day 3 - 10:00 AM",
      achievements: [
        "Delivered compelling 10-minute pitch",
        "Demonstrated live AI predictions",
        "Answered technical questions",
        "Received standing ovation"
      ]
    },
    {
      title: "Award Ceremony",
      description: "Recognition ceremony with industry leaders and government officials",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      timestamp: "Day 3 - 6:00 PM",
      achievements: [
        "Won 1st place overall",
        "Received ₹10 Lakh prize money",
        "Industry partnership offers",
        "Media interviews and coverage"
      ]
    }
  ];

  const judgesFeedback = [
    {
      judge: "Dr. Rajesh Kumar",
      designation: "Chief Technology Officer, Mining Corp India",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      feedback: `"RockGuard AI represents a paradigm shift in mining safety. The team's deep understanding of both AI technology and mining operations is remarkable. This solution has the potential to save countless lives."`,
      rating: 5
    },
    {
      judge: "Prof. Anita Sharma",
      designation: "Director, AI Research Institute, IIT Delhi",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      feedback: `"The technical sophistication of their AI algorithms is impressive. The 95% accuracy rate in geological risk prediction is a significant achievement that demonstrates both innovation and practical applicability."`,
      rating: 5
    },
    {
      judge: "Mr. Vikram Singh",
      designation: "Joint Secretary, Ministry of Coal",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      feedback: `"This solution addresses a critical national priority. The potential for widespread implementation across India's mining sector makes this one of the most impactful innovations we've seen."`,
      rating: 5
    }
  ];

  const competitionStats = [
    { label: "Participating Teams", value: "500+", icon: "Users" },
    { label: "Development Hours", value: "48", icon: "Clock" },
    { label: "Lines of Code", value: "15,000+", icon: "Code" },
    { label: "Final Ranking", value: "1st", icon: "Trophy" }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Trophy" size={16} className="text-secondary" />
            <span className="text-sm font-medium text-secondary">Competition Excellence</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Hackathon Highlights & Recognition
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Experience the thrilling journey through Smart India Hackathon 2025, from intense development sessions to the moment of victory and industry recognition.
          </p>
        </div>

        {/* Competition Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {competitionStats?.map((stat, index) => (
            <div key={index} className="bg-card rounded-xl p-6 text-center geological-shadow">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} className="text-secondary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">{stat?.value}</div>
              <div className="text-sm text-text-secondary">{stat?.label}</div>
            </div>
          ))}
        </div>

        {/* Competition Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Competition Journey</h3>
          
          {/* Timeline Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {competitionHighlights?.map((highlight, index) => (
              <button
                key={index}
                onClick={() => setActiveHighlight(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium industrial-transition ${
                  activeHighlight === index
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-text-secondary hover:text-primary hover:bg-muted'
                }`}
              >
                {highlight?.title}
              </button>
            ))}
          </div>

          {/* Active Highlight */}
          <div className="bg-card rounded-2xl p-8 geological-shadow">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-2 text-sm text-accent mb-4">
                  <Icon name="Clock" size={16} />
                  <span>{competitionHighlights?.[activeHighlight]?.timestamp}</span>
                </div>
                
                <h4 className="text-2xl font-bold text-primary mb-4">
                  {competitionHighlights?.[activeHighlight]?.title}
                </h4>
                
                <p className="text-text-secondary mb-6">
                  {competitionHighlights?.[activeHighlight]?.description}
                </p>

                <div>
                  <h5 className="text-lg font-semibold text-primary mb-3">Key Achievements</h5>
                  <ul className="space-y-2">
                    {competitionHighlights?.[activeHighlight]?.achievements?.map((achievement, idx) => (
                      <li key={idx} className="flex items-start text-text-secondary">
                        <Icon name="CheckCircle" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <Image 
                    src={competitionHighlights?.[activeHighlight]?.image}
                    alt={competitionHighlights?.[activeHighlight]?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl flex items-end p-6">
                  <div className="text-white">
                    <div className="text-lg font-semibold mb-1">
                      {competitionHighlights?.[activeHighlight]?.title}
                    </div>
                    <div className="text-sm opacity-90">
                      {competitionHighlights?.[activeHighlight]?.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Judging Criteria & Scores */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Judging Criteria & Scores</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {judgingCriteria?.map((criteria, index) => (
              <div key={index} className="bg-card rounded-xl p-6 geological-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center ${criteria?.color}`}>
                      <Icon name={criteria?.icon} size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">{criteria?.criterion}</h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-success">{criteria?.score}</div>
                    <div className="text-sm text-text-secondary">/{criteria?.maxScore}</div>
                  </div>
                </div>

                <div className="w-full bg-border rounded-full h-2 mb-4">
                  <div 
                    className="bg-success h-2 rounded-full" 
                    style={{width: `${(criteria?.score / criteria?.maxScore) * 100}%`}}
                  ></div>
                </div>

                <p className="text-sm text-text-secondary italic">
                  "{criteria?.feedback}"
                </p>
              </div>
            ))}
          </div>

          {/* Overall Score */}
          <div className="mt-8 bg-card rounded-2xl p-8 text-center geological-shadow">
            <div className="inline-flex items-center space-x-4 mb-4">
              <Icon name="Award" size={32} className="text-secondary" />
              <div>
                <div className="text-4xl font-bold text-primary">96.0</div>
                <div className="text-text-secondary">Overall Score</div>
              </div>
            </div>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Achieved the highest overall score among 500+ participating teams, demonstrating excellence across all evaluation criteria.
            </p>
          </div>
        </div>

        {/* Judges' Feedback */}
        <div>
          <h3 className="text-2xl font-bold text-primary text-center mb-8">Expert Judges' Feedback</h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {judgesFeedback?.map((judge, index) => (
              <div key={index} className="bg-card rounded-xl p-6 geological-shadow">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <Image 
                      src={judge?.avatar}
                      alt={judge?.judge}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{judge?.judge}</h4>
                    <p className="text-sm text-text-secondary">{judge?.designation}</p>
                  </div>
                </div>

                <div className="flex space-x-1 mb-4">
                  {[...Array(judge?.rating)]?.map((_, idx) => (
                    <Icon key={idx} name="Star" size={16} className="text-yellow-500 fill-current" />
                  ))}
                </div>

                <blockquote className="text-text-secondary italic">
                  {judge?.feedback}
                </blockquote>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-primary rounded-2xl p-8 text-center text-white">
          <Icon name="Trophy" size={48} className="text-secondary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Ready to Experience RockGuard AI?</h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            See how our award-winning solution can transform mining safety in your operations. Request a personalized demonstration today.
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
              iconName="Calendar"
              iconPosition="left"
              className="border-white/30 text-white hover:bg-white/10"
            >
              Schedule Meeting
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HackathonHighlights;