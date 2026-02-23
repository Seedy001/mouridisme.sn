import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'À Propos de Mouridisme.SN',
  description:
    'Mouridisme.SN est le portail numérique dédié à la diffusion du savoir, de la culture et des valeurs du Mouridisme fondé par Cheikh Ahmadou Bamba.',
  openGraph: {
    title: 'À Propos de Mouridisme.SN',
    description:
      'Le portail numérique dédié à la diffusion du savoir et des valeurs du Mouridisme.',
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
