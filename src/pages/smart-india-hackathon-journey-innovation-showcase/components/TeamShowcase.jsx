import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TeamShowcase = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Arjun Sharma",
      role: "Team Lead & AI Architect",
      expertise: "Machine Learning, Geological Data Analysis",
      education: "PhD in Computer Science, IIT Delhi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      contributions: [
        "Designed core AI architecture",
        "Developed prediction algorithms",
        "Led technical strategy"
      ],
      skills: ["Python", "TensorFlow", "Data Science", "AI/ML"],
      linkedin: "#",
      github: "#"
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Geological Engineer",
      expertise: "Mining Safety, Risk Assessment",
      education: "M.Tech in Mining Engineering, NIT Rourkela",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      contributions: [
        "Domain expertise validation",
        "Safety protocol integration",
        "Industry requirements analysis"
      ],
      skills: ["Geological Analysis", "Safety Protocols", "Risk Management", "Mining Operations"],
      linkedin: "#",
      github: "#"
    },
    {
      id: 3,
      name: "Rahul Kumar",
      role: "Full-Stack Developer",
      expertise: "Web Development, System Integration",
      education: "B.Tech in Computer Science, BITS Pilani",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      contributions: [
        "Built web platform",
        "Implemented real-time dashboard",
        "System architecture design"
      ],
      skills: ["React", "Node.js", "Database Design", "API Development"],
      linkedin: "#",
      github: "#"
    },
    {
      id: 4,
      name: "Sneha Reddy",
      role: "Data Scientist",
      expertise: "Data Analysis, Statistical Modeling",
      education: "M.Sc in Statistics, ISI Kolkata",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      contributions: [
        "Data preprocessing pipeline",
        "Statistical model validation",
        "Performance optimization"
      ],
      skills: ["R", "Python", "Statistical Analysis", "Data Visualization"],
      linkedin: "#",
      github: "#"
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "IoT Specialist",
      expertise: "Sensor Integration, Hardware",
      education: "B.Tech in Electronics, IIT Bombay",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      contributions: [
        "Sensor data integration",
        "Hardware compatibility",
        "Real-time data streaming"
      ],
      skills: ["IoT", "Embedded Systems", "Sensor Networks", "Hardware Integration"],
      linkedin: "#",
      github: "#"
    },
    {
      id: 6,
      name: "Ananya Gupta",
      role: "UX/UI Designer",
      expertise: "User Experience, Interface Design",
      education: "M.Des in Interaction Design, NID Ahmedabad",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
      contributions: [
        "User interface design",
        "User experience optimization",
        "Presentation design"
      ],
      skills: ["UI/UX Design", "Figma", "User Research", "Prototyping"],
      linkedin: "#",
      github: "#"
    }
  ];

  const teamStats = [
    { label: "Combined Experience", value: "25+ Years", icon: "Clock" },
    { label: "Technical Patents", value: "3 Filed", icon: "FileText" },
    { label: "Research Papers", value: "12 Published", icon: "BookOpen" },
    { label: "Industry Awards", value: "8 Received", icon: "Award" }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Icon name="Users" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Meet Our Team</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            The Minds Behind RockGuard AI
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            A diverse team of experts combining artificial intelligence, geological engineering, and mining safety expertise to create revolutionary solutions.
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {teamStats?.map((stat, index) => (
            <div key={index} className="bg-card rounded-xl p-6 text-center geological-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} className="text-accent" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">{stat?.value}</div>
              <div className="text-sm text-text-secondary">{stat?.label}</div>
            </div>
          ))}
        </div>

        {/* Team Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers?.map((member) => (
            <div key={member?.id} className="bg-card rounded-xl p-6 geological-shadow hover:geological-shadow-lg industrial-transition">
              {/* Avatar and Basic Info */}
              <div className="text-center mb-6">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto">
                    <Image 
                      src={member?.avatar} 
                      alt={member?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle" size={16} color="white" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-primary mb-1">{member?.name}</h3>
                <p className="text-accent font-medium mb-2">{member?.role}</p>
                <p className="text-sm text-text-secondary mb-2">{member?.expertise}</p>
                <p className="text-xs text-text-secondary">{member?.education}</p>
              </div>

              {/* Contributions */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-primary mb-3 flex items-center">
                  <Icon name="Target" size={16} className="mr-2" />
                  Key Contributions
                </h4>
                <ul className="space-y-2">
                  {member?.contributions?.map((contribution, index) => (
                    <li key={index} className="text-sm text-text-secondary flex items-start">
                      <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 text-accent flex-shrink-0" />
                      {contribution}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-primary mb-3 flex items-center">
                  <Icon name="Code" size={16} className="mr-2" />
                  Technical Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {member?.skills?.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-4 pt-4 border-t border-border">
                <a 
                  href={member?.linkedin}
                  className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 hover:bg-blue-500/20 industrial-transition"
                >
                  <Icon name="Linkedin" size={18} />
                </a>
                <a 
                  href={member?.github}
                  className="w-10 h-10 bg-gray-500/10 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-500/20 industrial-transition"
                >
                  <Icon name="Github" size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Team Philosophy */}
        <div className="mt-16 bg-card rounded-2xl p-8 geological-shadow">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-primary mb-4">Our Team Philosophy</h3>
            <p className="text-text-secondary max-w-3xl mx-auto">
              We believe that the most innovative solutions emerge from the intersection of diverse expertise. Our team combines deep technical knowledge with real-world mining experience to create AI solutions that truly understand and address industry challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Brain" size={32} className="text-primary" />
              </div>
              <h4 className="text-lg font-semibold text-primary mb-2">Innovation First</h4>
              <p className="text-sm text-text-secondary">
                We push the boundaries of what's possible with AI, always seeking novel approaches to complex problems.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={32} className="text-accent" />
              </div>
              <h4 className="text-lg font-semibold text-primary mb-2">Collaborative Spirit</h4>
              <p className="text-sm text-text-secondary">
                Our diverse backgrounds create a synergy that drives breakthrough innovations and comprehensive solutions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Shield" size={32} className="text-secondary" />
              </div>
              <h4 className="text-lg font-semibold text-primary mb-2">Safety Focused</h4>
              <p className="text-sm text-text-secondary">
                Every decision we make is guided by our commitment to protecting lives and improving mining safety.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamShowcase;