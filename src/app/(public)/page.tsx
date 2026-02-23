import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { IntroSection } from '@/components/home/IntroSection';
import { KhalifesShowcase } from '@/components/home/KhalifesShowcase';
import { KhassidasSection } from '@/components/home/KhassidasSection';
import { FeaturedArticles } from '@/components/home/FeaturedArticles';
import { EventsSection } from '@/components/home/EventsSection';
import { CTASection } from '@/components/home/CTASection';

export const metadata: Metadata = {
  title: 'Mouridisme.SN - Le portail officiel du Mouridisme | Cheikh Ahmadou Bamba',
  description:
    'Découvrez le Mouridisme : histoire de Cheikh Ahmadou Bamba, Khalifes Généraux, Khassidas, Grand Magal de Touba, articles et enseignements de la confrérie mouride.',
  openGraph: {
    title: 'Mouridisme.SN - Le portail officiel du Mouridisme',
    description:
      'Découvrez le Mouridisme : histoire de Cheikh Ahmadou Bamba, Khalifes Généraux, Khassidas, Grand Magal de Touba et enseignements de la confrérie mouride.',
  },
};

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
