'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useKhalifes } from '@/hooks/useKhalifes';
import { getImageUrl } from '@/lib/utils';
import { ArrowRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function KhalifesShowcase() {
    const { data: khalifes, isLoading } = useKhalifes();

    // Loading state
    if (isLoading) {
        return (
            <section className="py-24 bg-gradient-to-br from-mouride-green to-mouride-green-dark text-white relative">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-4">
                                <Skeleton className="h-[400px] w-full rounded-2xl bg-white/10" />
                                <Skeleton className="h-6 w-3/4 bg-white/10" />
                                <Skeleton className="h-4 w-1/2 bg-white/10" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (!khalifes || khalifes.length === 0) return null;

    // Get the first 3 Khalifes (or how many are available)
    const featuredKhalifes = khalifes.slice(0, 3);

    return (
        <section className="py-24 bg-gradient-to-br from-mouride-green to-mouride-green-dark text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 pattern-islamic opacity-10" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm mb-4">
                            Leadership Spirituel
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                            Les Guides Spirituels
                        </h2>
                        <p className="text-mouride-cream opacity-90 text-lg">
                            Découvrez l'histoire des Khalifes Généraux qui ont perpétué l'œuvre de Cheikh Ahmadou Bamba.
                        </p>
                    </div>

                    <Button variant="outline" className="hidden md:flex bg-transparent border-white/30 text-white hover:bg-white hover:text-mouride-green transition-colors" asChild>
                        <Link href="/khalifes">
                            Voir tous les Khalifes
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredKhalifes.map((khalife, index) => (
                        <motion.div
                            key={khalife.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <Link href={`/khalifes/${khalife.slug}`}>
                                <div className="space-y-4">
                                    {/* Image Card */}
                                    <div className="relative h-[450px] w-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl transition-all duration-300 group-hover:shadow-2xl group-hover:scale-[1.02]">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{
                                                backgroundImage: `url(${khalife.photo || '/images/placeholder-khalife.png'})`,
                                                backgroundColor: '#094338'
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                        <div className="absolute bottom-6 left-6 right-6">
                                            <div className="text-xs font-bold uppercase tracking-widest text-mouride-gold mb-2">
                                                {khalife.order_index === 0 ? 'Fondateur du Mouridisme' :
                                                    khalife.order_index === 1 ? '1er Khalife Général' :
                                                        `${khalife.order_index}e Khalife Général`}
                                            </div>
                                            <h3 className="text-2xl font-serif font-bold leading-tight mb-2">
                                                {khalife.name}
                                            </h3>
                                            <p className="text-sm text-white/80 line-clamp-2 mb-4">
                                                {khalife.bio_short}
                                            </p>
                                            <span className="inline-flex items-center text-sm font-medium text-white group-hover:text-mouride-gold transition-colors">
                                                Lire la biographie <ArrowRight className="ml-2 h-4 w-4" />
                                            </span>
                                        </div>
                                    </div>

                                    {/* Reign Period (Optional, if you want it outside) */}
                                    {/* <div className="text-center">
                                       <span className="text-sm font-medium opacity-70">
                                            {khalife.reign_start} — {khalife.reign_end || 'Présent'}
                                       </span>
                                    </div> */}
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline" className="w-full bg-transparent border-white/30 text-white hover:bg-white hover:text-mouride-green transition-colors" asChild>
                        <Link href="/khalifes">
                            Voir tous les Khalifes
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
