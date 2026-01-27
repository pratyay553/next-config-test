'use client';

import { useRef } from "react"

import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for individuals and small projects',
    features: ['Up to 5 projects', 'Basic analytics', '5GB storage', 'Community support', 'API access'],
    highlight: false,
  },
  {
    name: 'Professional',
    price: '$99',
    period: '/month',
    description: 'Ideal for growing teams and businesses',
    features: [
      'Unlimited projects',
      'Advanced analytics',
      '500GB storage',
      'Priority support',
      'Advanced API',
      'Custom domains',
      'Team collaboration',
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large-scale operations and enterprises',
    features: [
      'Unlimited everything',
      'Custom analytics',
      'Unlimited storage',
      '24/7 support',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
    ],
    highlight: false,
  },
];

export function PricingSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(plans.length).fill(false));
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  useEffect(() => {
    if (isVisible) {
      plans.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards((prev) => {
            const newVisible = [...prev];
            newVisible[index] = true;
            return newVisible;
          });
        }, index * 150);
      });
    }
  }, [isVisible]);

  return (
    <section id="pricing" ref={sectionRef} className="py-20 px-6 relative bg-gradient-to-b from-transparent via-secondary/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${
            isVisible ? 'animate-slide-bottom' : 'opacity-0'
          }`}>Simple, Transparent Pricing</h2>
          <p className={`text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'animate-slide-bottom' : 'opacity-0'
          }`}>
            Choose the perfect plan for your needs. Always flexible to scale as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              data-pricing-card
              className={`relative transition-all duration-500 transform ${
                visibleCards[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${plan.highlight ? 'md:scale-105' : ''}`}
            >
              {plan.highlight && (
                <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-accent rounded-3xl blur opacity-30 -z-10" />
              )}

              <div
                className={`p-8 rounded-3xl border transition-all duration-700 h-full flex flex-col ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-secondary/20 to-accent/20 border-secondary/50 shadow-2xl shadow-secondary/20'
                    : 'bg-white/50 border-border hover:border-secondary/30'
                } ${
                  visibleCards[index] ? (index === 0 ? 'animate-slide-left' : index === 2 ? 'animate-slide-right' : 'animate-fade-scale') : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
              >
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-full font-semibold mb-8 transition-all duration-300 transform hover:scale-105 ${
                    plan.highlight
                      ? 'bg-gradient-to-r from-secondary to-accent text-white hover:shadow-lg hover:shadow-secondary/50'
                      : 'border-2 border-secondary text-secondary hover:bg-secondary/10'
                  }`}
                >
                  Get Started
                </button>

                {/* Features List */}
                <div className="space-y-4 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
