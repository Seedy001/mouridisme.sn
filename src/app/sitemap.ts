import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';
import { SITE_CONFIG } from '@/lib/constants';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(supabaseUrl, supabaseKey);

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/articles`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/khalifes`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/bibliotheque`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/calendrier`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/a-propos`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // Dynamic: Articles
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, updated_at')
    .eq('is_published', true);

  const articlePages: MetadataRoute.Sitemap = (articles ?? []).map((article) => ({
    url: `${SITE_CONFIG.url}/articles/${article.slug}`,
    lastModified: new Date(article.updated_at),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Dynamic: Khalifes
  const { data: khalifes } = await supabase
    .from('khalifes')
    .select('slug, updated_at');

  const khalifesPages: MetadataRoute.Sitemap = (khalifes ?? []).map((khalife) => ({
    url: `${SITE_CONFIG.url}/khalifes/${khalife.slug}`,
    lastModified: new Date(khalife.updated_at),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Dynamic: Khassidas
  const { data: khassidas } = await supabase
    .from('khassidas')
    .select('slug, updated_at')
    .eq('is_published', true);

  const khassidasPages: MetadataRoute.Sitemap = (khassidas ?? []).map((k) => ({
    url: `${SITE_CONFIG.url}/bibliotheque/khassidas/${k.slug}`,
    lastModified: new Date(k.updated_at),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...articlePages, ...khalifesPages, ...khassidasPages];
}
