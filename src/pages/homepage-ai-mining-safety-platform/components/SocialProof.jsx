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

  return (
    <>
      {/* All content removed as per request: Trusted by Mining Leaders Worldwide, Academic Recognition, Awards & Recognition, Featured In */}
    </>
  );
};

export default SocialProof;