'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRecentArticles } from '@/hooks/useArticles';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { ArrowRight } from 'lucide-react';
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

    if (!articles || articles.length === 0) return null;

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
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
                    {articles.map((article, index) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ArticleCard article={article} />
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
