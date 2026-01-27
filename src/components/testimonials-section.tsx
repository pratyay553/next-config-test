'use client';

import { Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechStart',
    content: 'This platform completely transformed how we manage our projects. The interface is intuitive and the support team is exceptional.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager at InnovateCo',
    content: 'We saw a 40% improvement in team productivity within the first month. The collaboration features are outstanding.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    name: 'Emma Davis',
    role: 'Founder of GrowthLabs',
    content: 'The analytics dashboard gave us insights we never had before. Definitely worth every penny.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
  },
  {
    name: 'James Wilson',
    role: 'CTO at CloudVenture',
    content: 'Enterprise-grade security with a consumer-friendly interface. Best decision we made for our infrastructure.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  },
];

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAutoplay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoplay]);

  return (
    <section className="py-20 px-6 relative bg-gradient-to-b from-secondary/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Loved by Thousands of Users</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about their experience with our platform.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsAutoplay(false)}
          onMouseLeave={() => setIsAutoplay(true)}
          className="relative"
        >
          {/* Slides */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white/50 backdrop-blur border border-border rounded-3xl p-8 md:p-12">
                    {/* Rating */}
                    <div className="flex gap-2 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-xl text-foreground mb-8 leading-relaxed">"{testimonial.content}"</p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full border-2 border-secondary/30"
                      />
                      <div>
                        <p className="font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoplay(false);
                  setTimeout(() => setIsAutoplay(true), 5000);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-secondary w-8' : 'bg-secondary/30 hover:bg-secondary/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
