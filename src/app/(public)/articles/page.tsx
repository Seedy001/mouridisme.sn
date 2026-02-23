import type { Metadata } from 'next';
import ArticlesPageClient from './ArticlesPageClient';

export const metadata: Metadata = {
  title: 'Articles & Enseignements sur le Mouridisme',
  description:
    'Explorez notre collection d\'articles, d\'enseignements et d\'actualités sur le Mouridisme, Cheikh Ahmadou Bamba et la confrérie mouride.',
  openGraph: {
    title: 'Articles & Enseignements sur le Mouridisme',
    description:
      'Explorez notre collection d\'articles, d\'enseignements et d\'actualités sur le Mouridisme, Cheikh Ahmadou Bamba et la confrérie mouride.',
  },
};

export default function ArticlesPage() {
  return <ArticlesPageClient />;
}
