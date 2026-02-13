'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Feather, BookOpen } from 'lucide-react';
import type { Khassida } from '@/types/database';
import { cn } from '@/lib/utils';

interface KhassidaCardProps {
    khassida: Khassida;
}

export function KhassidaCard({ khassida }: KhassidaCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="h-full"
        >
            <Card className="h-full group relative overflow-hidden border border-mouride-gold/20 bg-card hover:border-mouride-gold/40 transition-colors shadow-sm hover:shadow-lg">

                {/* Decorative Islamic Pattern Background */}
                <div className="absolute inset-0 bg-[url('/patterns/arabesque.svg')] opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity duration-500" />
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-mouride-gold/10 to-transparent rounded-bl-full pointer-events-none" />

                <CardContent className="p-6 flex flex-col h-full relative z-10">

                    {/* Header: Icon & Category */}
                    <div className="flex justify-between items-start mb-5">
                        <div className="h-10 w-10 rounded-full bg-mouride-gold/10 flex items-center justify-center text-mouride-gold group-hover:bg-mouride-gold group-hover:text-white transition-colors duration-300">
                            <Feather className="h-5 w-5" />
                        </div>
                        {khassida.category && (
                            <Badge variant="outline" className="border-mouride-gold/30 text-mouride-gold/80 hover:bg-mouride-gold/5 font-serif tracking-wide">
                                {khassida.category}
                            </Badge>
                        )}
                    </div>

                    {/* Titles */}
                    <div className="mb-auto space-y-2">
                        <h3 className="text-2xl font-serif font-bold text-foreground leading-tight group-hover:text-mouride-gold transition-colors duration-300">
                            {khassida.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                            <span className="h-px w-8 bg-mouride-gold/40" />
                            {khassida.author}
                        </div>

                        {khassida.description && (
                            <p className="text-sm text-muted-foreground/80 leading-relaxed mt-4 line-clamp-3 italic">
                                "{khassida.description}"
                            </p>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-8 pt-4 border-t border-dashed border-border/60 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>{khassida.pages_count ? `${khassida.pages_count} pages` : 'Document PDF'}</span>
                        </div>

                        <Link
                            href={khassida.pdf_url || '#'}
                            target="_blank"
                            className={cn(
                                "flex items-center gap-2 text-sm font-semibold transition-all",
                                khassida.pdf_url
                                    ? "text-primary hover:text-mouride-gold hover:translate-x-1"
                                    : "text-muted-foreground cursor-not-allowed"
                            )}
                        >
                            Lire le PDF
                            <FileText className="h-4 w-4" />
                        </Link>
                    </div>

                </CardContent>
            </Card>
        </motion.div>
    );
}
