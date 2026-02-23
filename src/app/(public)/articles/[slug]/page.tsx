import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/lib/constants';
import ArticleDetailClient from './ArticleDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getArticle(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('articles')
    .select('title, excerpt, cover_image, author, published_at, updated_at, category:categories(name)')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();
  return data;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: 'Article non trouvé',
      description: 'L\'article que vous recherchez n\'existe pas.',
    };
  }

  const title = article.title;
  const description = article.excerpt || `Lisez "${article.title}" sur Mouridisme.SN`;

  return {
    title,
    description,
    authors: [{ name: article.author }],
    openGraph: {
      type: 'article',
      title,
      description,
      url: `${SITE_CONFIG.url}/articles/${slug}`,
      images: article.cover_image ? [{ url: article.cover_image, alt: title }] : [],
      publishedTime: article.published_at || undefined,
      authors: [article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: article.cover_image ? [article.cover_image] : [],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  const jsonLd = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt || undefined,
        image: article.cover_image || undefined,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Mouridisme.SN',
          url: SITE_CONFIG.url,
        },
        datePublished: article.published_at || undefined,
        dateModified: article.updated_at || undefined,
        mainEntityOfPage: `${SITE_CONFIG.url}/articles/${slug}`,
        articleSection: (article.category as any)?.name || 'Mouridisme',
        inLanguage: 'fr',
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ArticleDetailClient />
    </>
  );
}
