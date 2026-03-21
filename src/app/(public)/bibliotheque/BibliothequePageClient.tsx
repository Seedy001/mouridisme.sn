'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { getBibliotheque } from '@/services/bibliotheque.service';
import { useAllKhassidas } from '@/hooks/useKhassidas';
import { LibraryCard } from '@/components/bibliotheque/LibraryCard';
import { KhassidaCard } from '@/components/bibliotheque/KhassidaCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import {
  Search,
  BookOpen,
  X,
  ChevronLeft,
  ChevronRight,
  Scroll,
  Sparkles,
  BookMarked,
  FileText,
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function BibliothequePageClient() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('ouvrages');

  const { data, isLoading } = useQuery({
    queryKey: ['bibliotheque', page, search],
    queryFn: () => getBibliotheque({ page, pageSize: 12, search: search || undefined }),
  });

  const { data: khassidas, isLoading: khassidasLoading } = useAllKhassidas();

  const filteredKhassidas = search
    ? khassidas?.filter(
        k =>
          k.title.toLowerCase().includes(search.toLowerCase()) ||
          k.description?.toLowerCase().includes(search.toLowerCase())
      )
    : khassidas;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 50 } },
  };

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 dark:opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-mouride-green/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-mouride-teal/10 to-transparent rounded-full blur-3xl" />

        <div className="container mx-auto px-4 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="flex items-center gap-2 bg-mouride-green/10 dark:bg-mouride-green/20 text-mouride-green px-4 py-2 rounded-full border border-mouride-green/20">
                <div className="w-2 h-2 bg-mouride-green rounded-full animate-pulse" />
                <span className="text-sm font-medium">Savoir & Sagesse</span>
              </div>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight text-foreground">
              Bibliothèque{' '}
              <span className="bg-gradient-to-r from-mouride-green via-mouride-teal to-mouride-green bg-clip-text text-transparent animate-gradient-shift">
                Numérique
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Accédez à une vaste collection d&apos;ouvrages, de khassidas et de manuscrits.
              <br className="hidden md:block" />
              Une source de savoir authentique à portée de main.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-card border border-border/50 rounded-2xl shadow-lg p-2 hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  className="w-full pl-12 h-12 border-none shadow-none focus-visible:ring-0 focus-visible:bg-muted/30 bg-transparent text-base placeholder:text-muted-foreground/60 transition-colors"
                  placeholder="Rechercher par titre, auteur..."
                  value={search}
                  onChange={e => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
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
            </div>
          </motion.div>
        </div>
      </section>

      {/* Khassidas Info */}
      <section className="relative z-10 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              {
                icon: Sparkles,
                label: 'Bénédictions',
                desc: 'Source de Baraka',
                color: 'text-mouride-green',
              },
              {
                icon: BookMarked,
                label: 'Enseignements',
                desc: 'Guide Spirituel',
                color: 'text-mouride-teal',
              },
              {
                icon: Scroll,
                label: 'Poésie Sacrée',
                desc: 'Arabe Classique',
                color: 'text-mouride-gold',
              },
              {
                icon: FileText,
                label: 'Patrimoine',
                desc: 'Héritage Culturel',
                color: 'text-mouride-green',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="border border-border/50 rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow bg-card/50 hover:bg-card/80">
                  <item.icon className={`h-8 w-8 ${item.color} mb-3 opacity-80`} />
                  <h3 className="font-bold text-sm text-foreground">{item.label}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs
            value={activeTab}
            onValueChange={v => {
              setActiveTab(v);
              setPage(1);
            }}
            className="space-y-8"
          >
            <div className="flex justify-center">
              <TabsList className="h-12 p-1 bg-muted/50 backdrop-blur-sm rounded-full border border-border/50">
                <TabsTrigger
                  value="ouvrages"
                  className="h-10 px-6 rounded-full data-[state=active]:bg-mouride-green data-[state=active]:shadow-lg data-[state=active]:text-white text-sm font-medium transition-all"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Ouvrages
                  {data && (
                    <span className="ml-2 text-xs bg-mouride-green/20 px-2 py-0.5 rounded-full">
                      {data.count}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger
                  value="khassidas"
                  className="h-10 px-6 rounded-full data-[state=active]:bg-mouride-green data-[state=active]:shadow-lg data-[state=active]:text-white text-sm font-medium transition-all"
                >
                  <Scroll className="h-4 w-4 mr-2" />
                  Khassidas
                  {khassidas && (
                    <span className="ml-2 text-xs bg-mouride-green/20 px-2 py-0.5 rounded-full">
                      {khassidas.length}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              <TabsContent value="ouvrages" className="mt-0">
                {isLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                      <div key={i} className="space-y-3">
                        <Skeleton className="h-64 w-full rounded-2xl" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    ))}
                  </div>
                ) : !data?.data.length ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-24"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="inline-flex items-center justify-center h-16 w-16 bg-muted rounded-2xl mb-4 mx-auto"
                    >
                      <BookOpen className="h-8 w-8 text-muted-foreground/50" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">Aucun résultat</h3>
                    <p className="text-muted-foreground">Essayez d&apos;ajuster votre recherche.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  >
                    {data.data.map(item => (
                      <motion.div key={item.id} variants={itemVariants} className="h-full">
                        <LibraryCard item={item} />
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* Pagination */}
                {data && data.totalPages > 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center justify-center gap-4 mt-20 pt-12 border-t border-border/50"
                  >
                    <Button
                      variant="outline"
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="rounded-lg h-10 px-4 border border-border hover:bg-muted transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Précédent
                    </Button>
                    <span className="text-sm font-medium text-foreground">
                      Page {page} / {data.totalPages}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
                      disabled={page === data.totalPages}
                      className="rounded-lg h-10 px-4 border border-border hover:bg-muted transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Suivant
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </motion.div>
                )}
              </TabsContent>

              <TabsContent value="khassidas" className="mt-0">
                {khassidasLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <Skeleton key={i} className="h-48 w-full rounded-2xl" />
                    ))}
                  </div>
                ) : !filteredKhassidas?.length ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-24"
                  >
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="inline-flex items-center justify-center h-16 w-16 bg-muted rounded-2xl mb-4 mx-auto"
                    >
                      <Scroll className="h-8 w-8 text-muted-foreground/50" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">
                      Aucun khassida trouvé
                    </h3>
                  </motion.div>
                ) : (
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {filteredKhassidas.map(khassida => (
                      <motion.div key={khassida.id} variants={itemVariants} className="h-full">
                        <KhassidaCard khassida={khassida} />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
