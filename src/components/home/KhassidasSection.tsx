'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Scroll, ArrowRight, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useFeaturedKhassidas } from '@/hooks/useKhassidas';

export function KhassidasSection() {
    const { data: khassidas, isLoading } = useFeaturedKhassidas(4);

    if (isLoading) {
        return (
            <section className="py-24 bg-background">
                <div className="container mx-auto px-4">
                    <Skeleton className="h-10 w-64 mb-4" />
                    <Skeleton className="h-6 w-96 mb-12" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-4">
                                <Skeleton className="h-48 w-full rounded-xl" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-mouride-gold/5 -skew-x-12 z-0" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <span className="text-mouride-green font-medium uppercase tracking-wider text-sm mb-2 block">
                            Poesie Spirituelle
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                            Khassidas Populaires
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Les ecrits de Cheikh Ahmadou Bamba sont une source inepuisable de benedictions et de connaissances.
                        </p>
                    </div>
                    <Button variant="ghost" className="hidden md:flex group text-mouride-green hover:text-mouride-green-dark hover:bg-mouride-green/10" asChild>
                        <Link href="/bibliotheque">
                            Bibliotheque complete
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {khassidas?.map((khassida, index) => (
                        <motion.div
                            key={khassida.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full hover:shadow-lg transition-all duration-300 border-none bg-secondary/30 group cursor-pointer hover:bg-secondary/50">
                                <CardContent className="p-6 flex flex-col h-full">
                                    <div className="mb-4 p-3 rounded-xl bg-white w-fit text-mouride-gold shadow-sm group-hover:scale-110 transition-transform duration-300">
                                        <Scroll className="h-8 w-8" />
                                    </div>
                                    <div className="mb-auto">
                                        <span className="text-xs font-medium text-mouride-teal mb-2 block">
                                            {khassida.category}
                                        </span>
                                        <h3 className="text-xl font-bold font-serif mb-2 group-hover:text-mouride-green transition-colors">
                                            {khassida.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground line-clamp-3">
                                            {khassida.description}
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-border/50 flex justify-between items-center text-sm font-medium text-muted-foreground">
                                        <Link
                                            href={`/khassidas/${khassida.slug}`}
                                            className="flex items-center hover:text-foreground transition-colors"
                                        >
                                            <FileText className="mr-2 h-4 w-4" />
                                            Lire
                                        </Link>
                                        {khassida.pdf_url && (
                                            <a
                                                href={khassida.pdf_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center hover:text-foreground transition-colors"
                                            >
                                                <Download className="mr-2 h-4 w-4" />
                                                PDF
                                            </a>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline" className="w-full" asChild>
                        <Link href="/bibliotheque">
                            Voir toute la bibliotheque
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
