'use client';

import { useScrollAnimation } from '../hooks/use-scroll-animation';

export function ScrollDemoSection() {
  const { ref: section1, isVisible: isVisible1 } = useScrollAnimation({ threshold: 0.2 });
  const { ref: section2, isVisible: isVisible2 } = useScrollAnimation({ threshold: 0.2 });
  const { ref: section3, isVisible: isVisible3 } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="space-y-32 py-20 px-6">
      {/* Section 1: Text from Both Sides */}
      <section ref={section1} className="relative py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text from left */}
            <div className={`transition-all duration-700 ${
              isVisible1 ? 'animate-slide-left' : 'opacity-0'
            }`}>
              <h2 className="text-4xl font-bold text-foreground mb-6">Scroll Animation from Left</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Watch as this content slides in from the left side of the screen as you scroll down the page.
              </p>
              <p className="text-lg text-muted-foreground">
                Perfect for creating engaging storytelling experiences that guide your users through your content naturally.
              </p>
            </div>

            {/* Right side - Text from right */}
            <div className={`transition-all duration-700 delay-300 ${
              isVisible1 ? 'animate-slide-right' : 'opacity-0'
            }`}>
              <div className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl p-8 border border-secondary/30">
                <h3 className="text-2xl font-bold text-foreground mb-4">Interactive Elements</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Smooth cubic-bezier animations
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Staggered timing for depth
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    Intersection Observer detection
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Text from Top and Bottom */}
      <section ref={section2} className="relative py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Top content */}
            <div className={`transition-all duration-700 order-2 lg:order-1 ${
              isVisible2 ? 'animate-slide-top' : 'opacity-0'
            }`}>
              <div className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl p-8 border border-secondary/30">
                <h3 className="text-2xl font-bold text-foreground mb-4">Performance Optimized</h3>
                <p className="text-muted-foreground mb-4">
                  Our scroll animations use Intersection Observer API for optimal performance without constant scroll event listeners.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary">60fps</div>
                    <p className="text-sm text-muted-foreground">Smooth animations</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary">Lite</div>
                    <p className="text-sm text-muted-foreground">Bundle size</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom content */}
            <div className={`transition-all duration-700 delay-300 order-1 lg:order-2 ${
              isVisible2 ? 'animate-slide-bottom' : 'opacity-0'
            }`}>
              <h2 className="text-4xl font-bold text-foreground mb-6">Scroll from Top & Bottom</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Elements can slide in from multiple directions simultaneously, creating dynamic, engaging layouts.
              </p>
              <p className="text-lg text-muted-foreground">
                Combine different animation directions for complex, layered visual effects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Scale and Fade */}
      <section ref={section3} className="relative py-20">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center transition-all duration-700 ${
            isVisible3 ? 'animate-fade-scale' : 'opacity-0'
          }`}>
            <h2 className="text-5xl font-bold text-foreground mb-6">Scale & Fade Animations</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              Combine multiple animation effects for sophisticated entrance animations that capture attention.
            </p>

            {/* Animation showcase grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                { title: 'Fade Scale', animation: 'animate-fade-scale' },
                { title: 'Rotate In', animation: 'animate-rotate-in' },
                { title: 'Slide Left', animation: 'animate-slide-left' },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`${item.animation} p-8 rounded-2xl bg-gradient-to-br from-secondary/20 to-accent/20 border border-secondary/30 transition-all duration-500 hover:shadow-xl hover:-translate-y-2`}
                  style={{
                    animationDelay: isVisible3 ? `${index * 150}ms` : '0ms',
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-secondary/30 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-secondary">{index + 1}</span>
                  </div>
                  <h3 className="font-bold text-foreground">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
