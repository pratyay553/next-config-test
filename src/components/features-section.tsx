'use client';

import { Zap, Shield, Rocket, BarChart3, Users, Lightbulb } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance with millisecond response times',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance standards',
  },
  {
    icon: Rocket,
    title: 'Instant Deploy',
    description: 'Launch your application in minutes, not months',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time insights with beautiful visualizations',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Built-in tools for seamless team workflow',
  },
  {
    icon: Lightbulb,
    title: 'Smart Automation',
    description: 'AI-powered solutions for repetitive tasks',
  },
];

export function FeaturesSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(features.length).fill(false));
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  useEffect(() => {
    if (isVisible) {
      features.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards((prev) => {
            const newVisible = [...prev];
            newVisible[index] = true;
            return newVisible;
          });
        }, index * 100);
      });
    }
  }, [isVisible]);

  return (
    <section id="features" ref={sectionRef} className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${
            isVisible ? 'animate-slide-bottom' : 'opacity-0'
          }`}>
            Powerful Features Built for You
          </h2>
          <p className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'animate-slide-bottom' : 'opacity-0'
          }`}>
            Everything you need to build, deploy, and scale your applications with confidence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                data-feature-card
                className={`group p-8 rounded-2xl bg-white/50 backdrop-blur border border-border hover:border-secondary/50 transition-all duration-700 transform hover:-translate-y-2 hover:shadow-xl ${
                  visibleCards[index] ? (isEven ? 'animate-slide-left' : 'animate-slide-right') : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-secondary/40 group-hover:to-accent/40 transition-all duration-300">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground mb-4">{feature.description}</p>

                {/* Learn More Link */}
                <a href="#" className="inline-flex items-center text-secondary font-semibold hover:gap-2 gap-1 transition-all duration-300">
                  Learn more →
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-gradient-to-br from-secondary/5 to-accent/5 rounded-full blur-3xl -z-10" />
    </section>
  );
}
