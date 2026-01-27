'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import './hero-section.css';

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Transform Your Digital Experience';

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Gradient orbs - decorative */}
      <div className="absolute top-40 -right-32 w-96 h-96 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-tr from-secondary/10 to-accent/10 rounded-full blur-3xl" />

      {/* Badge */}
      <div
        className={`inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full border border-secondary/30 mb-8 transition-all duration-700 transform badge-hover ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <Sparkles className="w-4 h-4 text-secondary animate-spin" />
        <span className="text-sm font-medium text-secondary">New: AI-Powered Analytics</span>
      </div>

      {/* Main Heading */}
      <h1
        className={`text-4xl md:text-6xl lg:text-7xl font-bold text-center text-foreground mb-6 max-w-4xl transition-all duration-1000 transform heading-hover cursor-default ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{ minHeight: '1.2em' }}
      >
        {displayedText}
        <span className="animate-pulse">|</span>
      </h1>

      {/* Subtitle */}
      <p
        className={`text-lg md:text-xl text-muted-foreground max-w-2xl text-center mb-12 transition-all duration-1000 delay-300 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        Elevate your business with cutting-edge technology, stunning design, and seamless user experiences.
        Launch faster, grow smarter, and dominate your market.
      </p>

      {/* CTA Buttons */}
      <div
        className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-1000 delay-500 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <button className="primary-btn bg-gradient-to-r from-secondary to-accent text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 w-full sm:w-auto relative overflow-hidden group">
          <span className="relative z-10">Start Free Trial</span>
          <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
        <button className="secondary-btn border-2 border-secondary text-secondary px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 w-full sm:w-auto relative overflow-hidden group">
          <span className="relative z-10">Watch Demo</span>
          <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      </div>

      {/* Stats */}
      <div
        className={`grid grid-cols-3 gap-8 max-w-2xl transition-all duration-1000 delay-700 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center stat-card group cursor-pointer">
          <div className="text-3xl font-bold text-secondary mb-2 group-hover:text-accent transition-colors duration-300">10K+</div>
          <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Active Users</p>
        </div>
        <div className="text-center stat-card group cursor-pointer">
          <div className="text-3xl font-bold text-secondary mb-2 group-hover:text-accent transition-colors duration-300">99.9%</div>
          <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Uptime</p>
        </div>
        <div className="text-center stat-card group cursor-pointer">
          <div className="text-3xl font-bold text-secondary mb-2 group-hover:text-accent transition-colors duration-300">5s</div>
          <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">Response Time</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce">
        <ChevronDown className="w-6 h-6 text-secondary" />
      </div>
    </section>
  );
}
