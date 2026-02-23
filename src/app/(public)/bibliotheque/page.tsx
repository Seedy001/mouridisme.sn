import type { Metadata } from 'next';
import BibliothequePageClient from './BibliothequePageClient';

export const metadata: Metadata = {
  title: 'Bibliothèque Numérique Mouride - Khassidas & Ouvrages',
  description:
    'Accédez à notre bibliothèque numérique : khassidas de Cheikh Ahmadou Bamba, ouvrages islamiques, manuscrits et poésie sacrée mouride en arabe et wolofal.',
  openGraph: {
    title: 'Bibliothèque Numérique Mouride',
    description:
      'Khassidas, ouvrages et manuscrits de la confrérie mouride. Lecture en ligne et téléchargement PDF.',
  },
};

export default function BibliothequePage() {
  return <BibliothequePageClient />;
}
