import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/lib/constants';
import KhassidaDetailClient from './KhassidaDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: khassida } = await supabase
    .from('khassidas')
    .select('title, author, description, category')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (!khassida) {
    return {
      title: 'Khassida non trouvé',
      description: 'Le khassida demandé est introuvable.',
    };
  }

  const title = `${khassida.title} - Khassida par ${khassida.author}`;
  const description = khassida.description || `Lisez et écoutez le khassida "${khassida.title}" de ${khassida.author}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.url}/bibliotheque/khassidas/${slug}`,
      type: 'article',
    },
  };
}

export default function KhassidaDetailPage() {
  return <KhassidaDetailClient />;
}
