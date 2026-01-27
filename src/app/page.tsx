import { CanvasBackground } from '../components/canvas-background';
import { Header } from '../components/header';
import { HeroSection } from '../components/hero-section';
import { FeaturesSection } from '../components/features-section';
import { PricingSection } from '../components/pricing-section';
import { TestimonialsSection } from '../components/testimonials-section';
import { CTASection } from '../components/cta-section';
import { Footer } from '../components/footer';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Canvas Background Animation */}
      <CanvasBackground />

      {/* Header Navigation */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
