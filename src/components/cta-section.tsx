'use client';

import { useEffect, useState } from 'react';

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-accent/10 to-secondary/10 -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent/20 to-secondary/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-3xl mx-auto">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join thousands of companies already using Velocity to scale faster, innovate better, and grow smarter.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-secondary to-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-secondary/50 transition-all duration-300 transform hover:scale-105 w-full sm:w-auto">
              Start Your Free Trial
            </button>
            <button className="border-2 border-secondary text-secondary px-8 py-4 rounded-full font-semibold text-lg hover:bg-secondary/10 transition-all duration-300 w-full sm:w-auto">
              Schedule a Demo
            </button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">No credit card required • 14-day free trial • Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}
