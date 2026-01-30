'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useRecentArticles } from '@/hooks/useArticles';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { formatRelativeTime, getImageUrl } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from "@/components/ui/button";
export function FeaturedArticles() {
    const { data: articles, isLoading } = useRecentArticles(3);

    if (isLoading) {
        return (
            <section className="py-20 container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="h-48 w-full rounded-xl" />
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                            <span className="border-b-4 border-mouride-gold/30 pb-2">Actualités</span> & Enseignements
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl">
                            Les derniers articles, communiqués et ressources spirituelles.
                        </p>
                    </div>
                    <Link
                        href="/articles"
                        className="hidden md:flex items-center text-mouride-green hover:text-mouride-gold font-medium transition-colors group"
                    >
                        Voir tous les articles
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles?.map((article, index) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/articles/${article.slug}`}>
                                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-none group bg-card">
                                    <div className="relative h-56 overflow-hidden" style={{ backgroundColor: article.category?.color || '#0D5C4C' }}>
                                        <Image
                                            src={getImageUrl(article.cover_image)}
                                            alt={article.title}
                                            fill
                                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                        <div className="absolute top-4 left-4 z-10">
                                            <Badge className="bg-white/90 text-foreground hover:bg-white backdrop-blur-sm shadow-sm">
                                                {article.category?.name}
                                            </Badge>
                                        </div>
                                    </div>
                                    <CardContent className="p-6">
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                {article.published_at && formatRelativeTime(article.published_at)}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="h-3 w-3" />
                                                5 min de lecture
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold font-serif mb-3 line-clamp-2 group-hover:text-mouride-green transition-colors">
                                            {article.title}
                                        </h3>
                                        <p className="text-muted-foreground line-clamp-3 mb-4">
                                            {article.excerpt}
                                        </p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Button variant="outline" size="lg" className="w-full rounded-full" asChild>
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
