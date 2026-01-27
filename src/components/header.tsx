'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-40 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white text-lg font-bold">V</span>
          </div>
          <span className="font-bold text-lg text-foreground">Velocity</span>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-foreground hover:text-secondary transition-colors">
            Features
          </a>
          <a href="#solutions" className="text-foreground hover:text-secondary transition-colors">
            Solutions
          </a>
          <a href="#pricing" className="text-foreground hover:text-secondary transition-colors">
            Pricing
          </a>
          <a href="#about" className="text-foreground hover:text-secondary transition-colors">
            About
          </a>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:inline-block text-foreground hover:text-secondary transition-colors font-medium">
            Login
          </button>
          <button className="bg-gradient-to-r from-secondary to-accent text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-secondary/50 transition-all duration-300 transform hover:scale-105">
            Get Started
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 w-6 h-6 relative group"
          >
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-300 origin-center ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-300 origin-center ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <nav className="flex flex-col gap-4 px-6 py-4">
            <a href="#features" className="text-foreground hover:text-secondary transition-colors">
              Features
            </a>
            <a href="#solutions" className="text-foreground hover:text-secondary transition-colors">
              Solutions
            </a>
            <a href="#pricing" className="text-foreground hover:text-secondary transition-colors">
              Pricing
            </a>
            <a href="#about" className="text-foreground hover:text-secondary transition-colors">
              About
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
