import type { Metadata } from 'next';
import { KhalifesHero } from '@/components/khalifes';
import { KhalifesGrid } from '@/components/khalifes';
import { KhalifesTimeline } from '@/components/khalifes';

export const metadata: Metadata = {
  title: 'Les Khalifes Généraux du Mouridisme',
  description:
    'Découvrez la lignée des Khalifes Généraux des Mourides, de Cheikh Ahmadou Bamba à Serigne Mountakha Mbacké. Histoire, biographies et héritage spirituel.',
  openGraph: {
    title: 'Les Khalifes Généraux du Mouridisme',
    description:
      'Découvrez la lignée des Khalifes Généraux des Mourides, de Cheikh Ahmadou Bamba à Serigne Mountakha Mbacké.',
  },
};

export default function KhalifesPage() {
  return (
    <div className="w-full bg-background">
      <KhalifesHero />
      <KhalifesGrid />
      <KhalifesTimeline />
    </div>
  );
}
