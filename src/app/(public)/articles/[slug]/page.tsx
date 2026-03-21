import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/lib/constants';
import ArticleDetailClient from './ArticleDetailClient';
import type { Article } from '@/types/database';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getArticleForSSR(slug: string): Promise<Article | null> {
  const supabase = await createClient();

  const { data: article, error } = await supabase
    .from('articles')
    .select('*, category:categories(*)')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (error || !article) return null;

  const { data: articleTags } = await supabase
    .from('article_tags')
    .select('tag_id, tags(*)')
    .eq('article_id', article.id);

  article.tags = articleTags?.map((at: { tags: unknown }) => at.tags) || [];

  return article;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleForSSR(slug);

  if (!article) {
    return {
      title: 'Article non trouvé',
      description: "L'article que vous recherchez n'existe pas.",
    };
  }

  const title = article.title;
  const description = article.excerpt || `Lisez "${article.title}" sur Mouridisme.SN`;
  const url = `${SITE_CONFIG.url}/articles/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: article.author }],
    openGraph: {
      type: 'article',
      title,
      description,
      url,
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
  const article = await getArticleForSSR(slug);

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
      <ArticleDetailClient initialArticle={article} />
    </>
  );
}
