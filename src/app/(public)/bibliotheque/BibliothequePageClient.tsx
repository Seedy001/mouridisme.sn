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
import { Search, BookOpen, X, ChevronLeft, ChevronRight, Scroll, Sparkles, BookMarked, FileText } from 'lucide-react';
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
            (k) =>
                k.title.toLowerCase().includes(search.toLowerCase()) ||
                k.description?.toLowerCase().includes(search.toLowerCase())
        )
        : khassidas;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 50 } }
    };

    return (
        <div className="min-h-screen bg-muted/5 relative">
            <div className="absolute inset-0 bg-[url('/patterns/grid.svg')] opacity-[0.02] pointer-events-none" />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary/95 to-primary/80 text-white pt-32 pb-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/patterns/islamic-pattern.png')] opacity-10 mix-blend-overlay" />
                <div className="absolute -bottom-10 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10" />

                <div className="container mx-auto px-4 text-center relative z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/10 shadow-lg">
                            <BookOpen className="h-8 w-8 text-mouride-gold" />
                        </div>
                        <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 tracking-tight">
                            Bibliothèque <span className="text-mouride-gold/90">Numérique</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                            Accédez à une vaste collection d&apos;ouvrages, de khassidas et de manuscrits.
                            <br className="hidden md:block" />
                            Une source de savoir authentique à portée de main.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="max-w-2xl mx-auto relative group"
                    >
                        <div className="relative transform transition-all duration-300 group-hover:-translate-y-1">
                            <div className="absolute -inset-1 bg-gradient-to-r from-mouride-gold to-mouride-green rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                            <div className="relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
                                <Input
                                    className="w-full pl-14 pr-12 h-16 rounded-full bg-white text-foreground shadow-2xl border-none text-lg placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-mouride-gold/50 transition-shadow"
                                    placeholder="Rechercher par titre, auteur..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setPage(1);
                                    }}
                                />
                                {search && (
                                    <button
                                        onClick={() => setSearch('')}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1 hover:bg-muted rounded-full"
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
            <section className="relative z-10 -mt-8 mb-12 container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                    {[
                        { icon: Sparkles, label: "Bénédictions", desc: "Source de Baraka", color: "text-amber-500" },
                        { icon: BookMarked, label: "Enseignements", desc: "Guide Spirituel", color: "text-emerald-600" },
                        { icon: Scroll, label: "Poésie Sacrée", desc: "Arabe Classique", color: "text-blue-600" },
                        { icon: FileText, label: "Patrimoine", desc: "Héritage Culturel", color: "text-purple-600" },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-card/80 backdrop-blur-sm">
                                <CardContent className="p-4 flex flex-col items-center text-center">
                                    <item.icon className={`h-8 w-8 ${item.color} mb-2 opacity-80`} />
                                    <h3 className="font-bold text-sm">{item.label}</h3>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.desc}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Main Content */}
            <section className="pb-24 container mx-auto px-4 sm:px-6 lg:px-8">
                <Tabs value={activeTab} onValueChange={(v) => { setActiveTab(v); setPage(1); }} className="space-y-8">

                    <div className="flex justify-center">
                        <TabsList className="h-14 p-1 bg-muted/50 backdrop-blur-sm rounded-full border border-border/50">
                            <TabsTrigger value="ouvrages" className="h-12 px-8 rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary text-base transition-all">
                                <BookOpen className="h-4 w-4 mr-2" />
                                Ouvrages
                                {data && <span className="ml-2 text-xs bg-muted-foreground/10 px-2 py-0.5 rounded-full">{data.count}</span>}
                            </TabsTrigger>
                            <TabsTrigger value="khassidas" className="h-12 px-8 rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary text-base transition-all">
                                <Scroll className="h-4 w-4 mr-2" />
                                Khassidas
                                {khassidas && <span className="ml-2 text-xs bg-muted-foreground/10 px-2 py-0.5 rounded-full">{khassidas.length}</span>}
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <AnimatePresence mode="wait">
                        <TabsContent value="ouvrages" className="mt-0">
                            {isLoading ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                        <div key={i} className="space-y-3">
                                            <Skeleton className="h-64 w-full rounded-xl" />
                                            <Skeleton className="h-4 w-3/4" />
                                            <Skeleton className="h-4 w-1/2" />
                                        </div>
                                    ))}
                                </div>
                            ) : !data?.data.length ? (
                                <div className="text-center py-20">
                                    <BookOpen className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Aucun résultat</h3>
                                    <p className="text-muted-foreground">Essayez d&apos;ajuster votre recherche.</p>
                                </div>
                            ) : (
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="show"
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
                                >
                                    {data.data.map((item) => (
                                        <motion.div key={item.id} variants={itemVariants} className="h-full">
                                            <LibraryCard item={item} />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            )}

                            {/* Pagination */}
                            {data && data.totalPages > 1 && (
                                <div className="flex items-center justify-center gap-6 mt-16">
                                    <Button
                                        variant="outline"
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        disabled={page === 1}
                                        className="rounded-full h-12 w-12 p-0 hover:bg-primary hover:text-white transition-colors"
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </Button>
                                    <span className="text-sm font-medium font-serif">
                                        Page {page} / {data.totalPages}
                                    </span>
                                    <Button
                                        variant="outline"
                                        onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                                        disabled={page === data.totalPages}
                                        className="rounded-full h-12 w-12 p-0 hover:bg-primary hover:text-white transition-colors"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </Button>
                                </div>
                            )}
                        </TabsContent>

                        <TabsContent value="khassidas" className="mt-0">
                            {khassidasLoading ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {[1, 2, 3, 4, 5, 6].map((i) => (
                                        <Skeleton key={i} className="h-48 w-full rounded-xl" />
                                    ))}
                                </div>
                            ) : !filteredKhassidas?.length ? (
                                <div className="text-center py-20">
                                    <Scroll className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Aucun khassida trouvé</h3>
                                </div>
                            ) : (
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="show"
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {filteredKhassidas.map((khassida) => (
                                        <motion.div key={khassida.id} variants={itemVariants} className="h-full">
                                            <KhassidaCard khassida={khassida} />
                                        </motion.div>
                                    ))}
                                </motion.div>
                            )}
                        </TabsContent>
                    </AnimatePresence>
                </Tabs>
            </section>
        </div>
    );
}
