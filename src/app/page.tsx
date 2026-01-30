import { Hero } from '@/components/home/Hero';
import { IntroSection } from '@/components/home/IntroSection';
import { KhalifesShowcase } from '@/components/home/KhalifesShowcase';
import { KhassidasSection } from '@/components/home/KhassidasSection';
import { FeaturedArticles } from '@/components/home/FeaturedArticles';
import { EventsSection } from '@/components/home/EventsSection';
import { CTASection } from '@/components/home/CTASection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <IntroSection />
      <KhalifesShowcase />
      <FeaturedArticles />
      <KhassidasSection />
      <EventsSection />
      <CTASection />
    </div>
  );
}
