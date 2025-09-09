import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CaseStudyPreviews = () => {
  const [selectedCase, setSelectedCase] = useState(0);

  const caseStudies = [
    {
      id: 1,
      title: 'Copper Mountain Mining - British Columbia',
      location: 'Vancouver, Canada',
      mineType: 'Open Pit Copper Mine',
      duration: '18 months',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070',
      challenge: 'Frequent slope instability events causing production delays and safety concerns',
      solution: 'Deployed RockGuard AI with 247 sensors across critical slope areas',
      results: {
        safetyImprovement: '89%',
        costSavings: '$2.4M',
        downtimeReduction: '76%',
        incidentPrevention: '12 major events'
      },
      beforeAfter: {
        before: {
          incidents: 18,
          downtime: 145,
          costs: 3200000,
          warnings: 0.5
        },
        after: {
          incidents: 2,
          downtime: 35,
          costs: 800000,
          warnings: 4.8
        }
      },
      testimonial: {
        quote: `RockGuard AI has transformed our safety operations. The early warning system prevented what could have been catastrophic slope failures, saving both lives and millions in equipment.`,
        author: 'Sarah Mitchell',
        position: 'Chief Safety Officer',
        avatar: 'https://randomuser.me/api/portraits/women/32.jpg'
      }
    },
    {
      id: 2,
      title: 'Iron Ridge Mining Complex - Australia',
      location: 'Perth, Australia',
      mineType: 'Underground Iron Ore',
      duration: '24 months',
      image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=2070',
      challenge: 'Seismic activity threatening underground operations and worker safety',
      solution: 'Integrated seismic monitoring network with AI-powered prediction algorithms',
      results: {
        safetyImprovement: '94%',
        costSavings: '$4.1M',
        downtimeReduction: '82%',
        incidentPrevention: '8 seismic events'
      },
      beforeAfter: {
        before: {
          incidents: 15,
          downtime: 198,
          costs: 4800000,
          warnings: 1.2
        },
        after: {
          incidents: 1,
          downtime: 36,
          costs: 700000,
          warnings: 6.2
        }
      },
      testimonial: {
        quote: `The predictive capabilities of RockGuard AI gave us unprecedented insight into seismic risks. We've prevented multiple potential disasters and significantly improved our operational efficiency.`,
        author: 'James Thompson',position: 'Operations Manager',avatar: 'https://randomuser.me/api/portraits/men/45.jpg'
      }
    },
    {
      id: 3,
      title: 'Gold Valley Operations - Nevada',location: 'Nevada, USA',mineType: 'Surface Gold Mine',duration: '12 months',image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2025',challenge: 'Ground subsidence affecting equipment stability and operational safety',solution: 'Comprehensive ground monitoring with AI-driven subsidence prediction',
      results: {
        safetyImprovement: '91%',costSavings: '$1.8M',
        downtimeReduction: '68%',incidentPrevention: '6 subsidence events'
      },
      beforeAfter: {
        before: {
          incidents: 12,
          downtime: 89,
          costs: 2100000,
          warnings: 0.8
        },
        after: {
          incidents: 1,
          downtime: 28,
          costs: 300000,
          warnings: 3.9
        }
      },
      testimonial: {
        quote: `RockGuard AI's ground monitoring capabilities exceeded our expectations. The system accurately predicted subsidence events, allowing us to relocate equipment and personnel safely.`,
        author: 'Maria Rodriguez',
        position: 'Site Engineer',
        avatar: 'https://randomuser.me/api/portraits/women/28.jpg'
      }
    }
  ];

  const currentCase = caseStudies?.[selectedCase];

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <Icon name="FileText" size={24} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-slate-300 font-semibold text-lg">Real-World Impact</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Success Stories from the Field
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover how mining operations worldwide have transformed their safety protocols 
            and operational efficiency with RockGuard AI's predictive technology.
          </p>
        </div>

        {/* Case Study Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {caseStudies?.map((study, index) => (
            <button
              key={study?.id}
              onClick={() => setSelectedCase(index)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                selectedCase === index
                  ? 'bg-orange-500 border-orange-400 text-white' :'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600 hover:bg-slate-700'
              }`}
            >
              <div className="font-semibold mb-1">{study?.title}</div>
              <div className="text-sm opacity-80">{study?.location} • {study?.mineType}</div>
            </button>
          ))}
        </div>

        {/* Selected Case Study */}
        <div className="bg-slate-800 rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-64 lg:h-auto overflow-hidden">
              <Image
                src={currentCase?.image}
                alt={currentCase?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <div className="text-sm text-orange-400 font-medium mb-2">
                  {currentCase?.mineType} • {currentCase?.duration}
                </div>
                <h3 className="text-2xl font-bold">{currentCase?.title}</h3>
                <div className="flex items-center space-x-2 mt-2">
                  <Icon name="MapPin" size={16} className="text-slate-300" />
                  <span className="text-slate-300">{currentCase?.location}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12">
              <div className="space-y-8">
                {/* Challenge & Solution */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-orange-400 mb-3">Challenge</h4>
                    <p className="text-slate-300">{currentCase?.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-orange-400 mb-3">Solution</h4>
                    <p className="text-slate-300">{currentCase?.solution}</p>
                  </div>
                </div>

                {/* Key Results */}
                <div>
                  <h4 className="text-lg font-semibold text-orange-400 mb-4">Key Results</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-400 mb-1">
                        {currentCase?.results?.safetyImprovement}
                      </div>
                      <div className="text-sm text-slate-300">Safety Improvement</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-blue-400 mb-1">
                        {currentCase?.results?.costSavings}
                      </div>
                      <div className="text-sm text-slate-300">Cost Savings</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-400 mb-1">
                        {currentCase?.results?.downtimeReduction}
                      </div>
                      <div className="text-sm text-slate-300">Downtime Reduction</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-orange-400 mb-1">
                        {currentCase?.results?.incidentPrevention}
                      </div>
                      <div className="text-sm text-slate-300">Incidents Prevented</div>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-slate-700 rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <Image
                      src={currentCase?.testimonial?.avatar}
                      alt={currentCase?.testimonial?.author}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-slate-300 italic mb-4">
                        "{currentCase?.testimonial?.quote}"
                      </p>
                      <div>
                        <div className="font-semibold text-white">
                          {currentCase?.testimonial?.author}
                        </div>
                        <div className="text-sm text-slate-400">
                          {currentCase?.testimonial?.position}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Before/After Comparison */}
        <div className="mt-16 bg-slate-800 rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-center mb-8">Before vs After Implementation</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon name="AlertTriangle" size={24} color="white" />
                </div>
                <h4 className="text-xl font-bold text-red-400 mb-2">Before RockGuard AI</h4>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Safety Incidents</span>
                  <span className="text-red-400 font-bold">{currentCase?.beforeAfter?.before?.incidents}/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Downtime Hours</span>
                  <span className="text-red-400 font-bold">{currentCase?.beforeAfter?.before?.downtime}/month</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Annual Costs</span>
                  <span className="text-red-400 font-bold">${(currentCase?.beforeAfter?.before?.costs / 1000000)?.toFixed(1)}M</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Warning Time</span>
                  <span className="text-red-400 font-bold">{currentCase?.beforeAfter?.before?.warnings} hours</span>
                </div>
              </div>
            </div>

            {/* After */}
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon name="CheckCircle" size={24} color="white" />
                </div>
                <h4 className="text-xl font-bold text-green-400 mb-2">After RockGuard AI</h4>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Safety Incidents</span>
                  <span className="text-green-400 font-bold">{currentCase?.beforeAfter?.after?.incidents}/year</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Downtime Hours</span>
                  <span className="text-green-400 font-bold">{currentCase?.beforeAfter?.after?.downtime}/month</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Annual Costs</span>
                  <span className="text-green-400 font-bold">${(currentCase?.beforeAfter?.after?.costs / 1000000)?.toFixed(1)}M</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300">Warning Time</span>
                  <span className="text-green-400 font-bold">{currentCase?.beforeAfter?.after?.warnings} hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyPreviews;