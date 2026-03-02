'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import { useArticle, useRelatedArticles } from '@/hooks/useArticles';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, ArrowRight, Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import { ArticleHero } from '@/components/articles/ArticleHero';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { Badge } from '@/components/ui/badge';
import type { Article } from '@/types/database';

export default function ArticleDetailClient({ initialArticle }: { initialArticle?: Article | null }) {
  const { slug } = useParams<{ slug: string }>();
  const { data: article, isLoading } = useArticle(slug, initialArticle);
  const { data: relatedArticles } = useRelatedArticles(
    article?.id || '',
    article?.category_id || '',
    3
  );

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Skeleton className="h-[60vh] w-full" />
        <div className="container mx-auto px-4 py-12 max-w-4xl space-y-4">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-5/6" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-96 w-full rounded-xl mt-8" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Article non trouvé</h1>
        <p className="text-muted-foreground mb-8 text-lg">L&apos;article que vous recherchez n&apos;existe pas ou a été déplacé.</p>
        <Button asChild size="lg" className="rounded-full">
          <Link href="/articles">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux articles
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-background">
      {/* Immersive Hero */}
      <ArticleHero article={article} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar / Share (Desktop) */}
          <div className="hidden lg:block w-16 pt-8 sticky top-24 h-fit">
            <div className="flex flex-col gap-4 items-center">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider writing-mode-vertical mb-2">Partager</span>
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10 hover:text-blue-600 hover:border-blue-600 transition-colors">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10 hover:text-sky-500 hover:border-sky-500 transition-colors">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10 hover:text-blue-700 hover:border-blue-700 transition-colors">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full h-10 w-10 hover:text-green-600 hover:border-green-600 transition-colors">
                <LinkIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 max-w-4xl mx-auto">

            {/* Excerpt */}
            {article.excerpt && (
              <div className="mb-10 p-6 md:p-8 bg-muted/30 border-l-4 border-mouride-gold rounded-r-xl">
                <p className="text-xl md:text-2xl text-foreground font-serif italic leading-relaxed">
                  "{article.excerpt}"
                </p>
              </div>
            )}

            {/* Markdown Content */}
            <div className="prose prose-lg md:prose-xl dark:prose-invert max-w-none
                 prose-headings:font-serif prose-headings:font-bold prose-headings:text-foreground
                 prose-p:text-muted-foreground prose-p:leading-relaxed
                 prose-a:text-mouride-green prose-a:no-underline hover:prose-a:underline
                 prose-img:rounded-xl prose-img:shadow-lg
                 prose-blockquote:border-l-mouride-gold prose-blockquote:bg-muted/10 prose-blockquote:py-2 prose-blockquote:px-6
                 pb-12 border-b border-border"
            >
              <ReactMarkdown rehypePlugins={[rehypeSlug]}>{article.content}</ReactMarkdown>
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="py-8">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Badge key={tag.id} variant="secondary" className="px-3 py-1 text-sm rounded-full hover:bg-mouride-green hover:text-white transition-colors cursor-pointer">
                      #{tag.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Mobile Share */}
            <div className="lg:hidden flex items-center justify-center gap-4 py-8 border-t border-b border-border my-8">
              <span className="font-serif font-bold mr-2">Partager cet article :</span>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground"><Facebook className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground"><Twitter className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground"><Linkedin className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground"><LinkIcon className="h-5 w-5" /></Button>
            </div>

          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles && relatedArticles.length > 0 && (
          <div className="mt-24 pt-12 border-t border-border">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-serif font-bold">À lire aussi</h2>
              <Link href="/articles" className="text-mouride-green hover:text-mouride-gold font-medium flex items-center transition-colors">
                Tous les articles <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
