'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useArticles } from '@/hooks/useArticles';
import { useCategories } from '@/hooks/useCategories';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import { ArticleCard } from '@/components/articles/ArticleCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export default function ArticlesPageClient() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [categorySlug, setCategorySlug] = useState('');

  const { data: articlesData, isLoading } = useArticles({
    page,
    pageSize: 13, // 1 featured + 12 grid
    search: search || undefined,
    categorySlug: categorySlug || undefined,
  });

  const { data: categories } = useCategories();

  // Derived state
  const hasMultiplePages = articlesData && articlesData.totalPages > 1;
  const showFeatured =
    page === 1 && !search && !categorySlug && articlesData?.data && articlesData.data.length > 0;

  // If showing featured, the first article is featured, rest are grid
  const featuredArticle = showFeatured ? articlesData?.data[0] : null;
  const gridArticles = showFeatured ? articlesData?.data.slice(1) : articlesData?.data;

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 dark:opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-mouride-green/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-mouride-teal/10 to-transparent rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="flex items-center gap-2 bg-mouride-green/10 dark:bg-mouride-green/20 text-mouride-green px-4 py-2 rounded-full border border-mouride-green/20">
                <div className="w-2 h-2 bg-mouride-green rounded-full animate-pulse" />
                <span className="text-sm font-medium">Explorez nos enseignements</span>
              </div>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Articles &amp;{' '}
              <span className="bg-gradient-to-r from-mouride-green via-mouride-teal to-mouride-green bg-clip-text text-transparent animate-gradient-shift">
                Enseignements
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Découvrez notre collection d&#39;articles, d&#39;enseignements et d&#39;actualités sur le
              Mouridisme, Cheikh Ahmadou Bamba et la confrérie mouride.
            </p>
          </motion.div>

          {/* Search & Filter Toolbar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-card border border-border/50 rounded-2xl shadow-lg p-2 flex flex-col md:flex-row gap-3 hover:shadow-xl transition-shadow duration-300">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Rechercher des articles..."
                  value={search}
                  onChange={e => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="pl-12 border-none shadow-none focus-visible:ring-0 focus-visible:bg-muted/30 bg-transparent h-12 text-base transition-colors"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              <div className="h-px md:h-12 w-full md:w-px bg-border" />

              <div className="w-full md:w-56 flex items-center">
                <Select
                  value={categorySlug}
                  onValueChange={value => {
                    setCategorySlug(value === 'all' ? '' : value);
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="border-none shadow-none focus:ring-0 h-12 bg-transparent text-base hover:bg-muted/20 transition-colors">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Filter className="h-5 w-5" />
                      <SelectValue placeholder="Catégorie" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les catégories</SelectItem>
                    {categories?.map(cat => (
                      <SelectItem key={cat.id} value={cat.slug}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>

          {/* Active Filters Display */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            {(categorySlug || search) && (
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {categorySlug && (
                  <Badge
                    variant="secondary"
                    className="px-4 py-2 rounded-full gap-2 hover:bg-secondary/80 transition-colors"
                  >
                    <span className="text-sm">
                      {categories?.find(c => c.slug === categorySlug)?.name}
                    </span>
                    <button
                      onClick={() => setCategorySlug('')}
                      className="hover:text-destructive transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="py-16 pb-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            // Loading Skeletons
            <div className="space-y-12">
              <Skeleton className="h-96 w-full rounded-3xl" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="h-56 w-full rounded-2xl" />
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          ) : !articlesData?.data.length ? (
            // No results state
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center py-32"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-muted to-muted/50 rounded-2xl h-20 w-20 flex items-center justify-center mx-auto mb-6 border border-border/50"
              >
                <Search className="h-10 w-10 text-muted-foreground" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Aucun article trouvé</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                Essayez de modifier vos termes de recherche ou de changer de catégorie.
              </p>
              <Button
                onClick={() => {
                  setSearch('');
                  setCategorySlug('');
                  setPage(1);
                }}
                className="bg-mouride-green hover:bg-mouride-green/90 text-white rounded-xl h-11 px-6 transition-all hover:shadow-lg"
              >
                Réinitialiser les filtres
              </Button>
            </motion.div>
          ) : (
            // Results
            <div className="space-y-12">
              {/* Featured Article (Only on first page, no filters) */}
              {featuredArticle && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  <ArticleCard
                    article={featuredArticle}
                    variant="featured"
                    className="rounded-3xl"
                  />
                </motion.div>
              )}

              {/* Grid Layout */}
              {gridArticles && gridArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gridArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.5 }}
                      viewport={{ once: true, margin: '0px 0px -100px 0px' }}
                    >
                      <ArticleCard article={article} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Pagination */}
          {hasMultiplePages && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center justify-center gap-4 mt-20 pt-12 border-t border-border/50"
            >
              <Button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-xl h-11 px-5 border border-border hover:bg-muted hover:border-border transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                variant="outline"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Précédent
              </Button>

              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(5, articlesData.totalPages) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <Button
                      key={p}
                      variant={page === p ? 'default' : 'ghost'}
                      size="icon"
                      className={`rounded-lg w-10 h-10 transition-all ${
                        page === p
                          ? 'bg-mouride-green text-white shadow-lg hover:bg-mouride-green/90'
                          : 'text-foreground hover:bg-muted'
                      }`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </Button>
                  );
                })}
                {articlesData.totalPages > 5 && (
                  <span className="text-muted-foreground px-2">…</span>
                )}
              </div>

              <Button
                onClick={() => setPage(p => Math.min(articlesData.totalPages, p + 1))}
                disabled={page === articlesData.totalPages}
                className="rounded-xl h-11 px-5 border border-border hover:bg-muted hover:border-border transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                variant="outline"
              >
                Suivant
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
