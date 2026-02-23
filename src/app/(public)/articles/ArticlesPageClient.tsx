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
  SelectValue
} from "@/components/ui/select";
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
  const showFeatured = page === 1 && !search && !categorySlug && articlesData?.data && articlesData.data.length > 0;

  // If showing featured, the first article is featured, rest are grid
  const featuredArticle = showFeatured ? articlesData?.data[0] : null;
  const gridArticles = showFeatured ? articlesData?.data.slice(1) : articlesData?.data;

  return (
    <div className="min-h-screen bg-muted/10">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-mouride-green/10 to-transparent pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-foreground">
              Médiathèque & <span className="text-mouride-green">Savoir</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Explorez notre collection d'articles, d'enseignements et d'actualités sur le Mouridisme.
            </p>
          </motion.div>

          {/* Search & Filter Toolbar */}
          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-lg p-2 flex flex-col md:flex-row gap-3 border border-border/50">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="pl-10 border-none shadow-none focus-visible:ring-0 bg-transparent h-12 text-base"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="h-px md:h-12 w-full md:w-px bg-border my-2 md:my-0 md:mx-2" />

            <div className="w-full md:w-64">
              <Select
                value={categorySlug}
                onValueChange={(value) => {
                  setCategorySlug(value === 'all' ? '' : value);
                  setPage(1);
                }}
              >
                <SelectTrigger className="border-none shadow-none focus:ring-0 h-12 bg-transparent text-base">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Catégorie" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  {categories?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.slug}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters Display */}
          {(categorySlug || search) && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categorySlug && (
                <Badge variant="secondary" className="px-3 py-1">
                  Catégorie: {categories?.find(c => c.slug === categorySlug)?.name}
                  <button onClick={() => setCategorySlug('')} className="ml-2 hover:text-destructive"><X className="h-3 w-3" /></button>
                </Badge>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {isLoading ? (
            // Loading Skeletons
            <div className="space-y-10">
              <Skeleton className="h-[400px] w-full rounded-3xl" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-56 w-full rounded-2xl" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          ) : !articlesData?.data.length ? (
            // No results state
            <div className="text-center py-32">
              <div className="bg-muted rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold font-serif mb-2">Aucun article trouvé</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Essayez de modifier vos termes de recherche ou de changer de catégorie.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSearch('');
                  setCategorySlug('');
                  setPage(1);
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            // Results
            <div className="space-y-12">
              {/* Featured Article (Only on first page, no filters) */}
              {featuredArticle && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <ArticleCard article={featuredArticle} variant="featured" className="rounded-3xl" />
                </motion.div>
              )}

              {/* Grid Layout */}
              {gridArticles && gridArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {gridArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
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
            <div className="flex items-center justify-center gap-6 mt-20">
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-full h-12 px-6"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Précédent
              </Button>
              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(5, articlesData.totalPages) }, (_, i) => {
                  // Simple logic to show some pages, ideally complex pagination logic
                  const p = i + 1;
                  return (
                    <Button
                      key={p}
                      variant={page === p ? "default" : "ghost"}
                      size="icon"
                      className="rounded-full w-10 h-10"
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </Button>
                  )
                })}
                {articlesData.totalPages > 5 && <span className="text-muted-foreground">...</span>}
              </div>
              <Button
                variant="outline"
                onClick={() => setPage((p) => Math.min(articlesData.totalPages, p + 1))}
                disabled={page === articlesData.totalPages}
                className="rounded-full h-12 px-6"
              >
                Suivant
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
