'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRecentArticles } from '@/hooks/useArticles';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { ArrowRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export function FeaturedArticles() {
  const { data: articles, isLoading } = useRecentArticles(3);

  if (isLoading) {
    return (
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-52 w-full rounded-2xl" />
                <Skeleton className="h-5 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-1/2 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!articles || articles.length === 0) return null;

  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-mouride-green/5 dark:bg-mouride-teal/10 border border-mouride-green/10 dark:border-mouride-teal/20 text-mouride-green dark:text-mouride-teal text-xs font-semibold uppercase tracking-wider mb-4">
              Actualités
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold mb-3 text-foreground">
              Actualités & Enseignements
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Les derniers articles, communiqués et ressources spirituelles.
            </p>
          </div>
          <Link
            href="/articles"
            className="hidden md:inline-flex items-center gap-2 text-mouride-green dark:text-mouride-teal hover:gap-3 font-semibold text-sm transition-all duration-200"
          >
            Voir tous les articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
            >
              <ArticleCard article={article} />
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-10 text-center md:hidden">
          <Button variant="outline" size="lg" className="w-full rounded-xl font-semibold" asChild>
            <Link href="/articles">
              Voir tous les articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
