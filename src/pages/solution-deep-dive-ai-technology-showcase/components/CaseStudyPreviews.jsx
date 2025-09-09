import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CaseStudyPreviews = () => {
  const [selectedCase, setSelectedCase] = useState(0);

  const caseStudies = [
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