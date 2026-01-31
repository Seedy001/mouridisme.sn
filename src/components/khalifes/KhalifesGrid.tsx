'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useKhalifes } from '@/hooks/useKhalifes';
import { ArrowRight, Calendar } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function KhalifesGrid() {
    const { data: khalifes, isLoading } = useKhalifes();

    if (isLoading) {
        return (
            <section className="py-20 md:py-32 bg-[#F9FAFB]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="space-y-4">
                                <Skeleton className="h-[450px] w-full rounded-xl" />
                                <div className="space-y-2">
                                    <Skeleton className="h-6 w-3/4" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (!khalifes || khalifes.length === 0) {
        return (
            <section className="py-20 bg-[#F9FAFB]">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-gray-500 text-lg">Aucun khalife trouvé.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 md:py-32 bg-[#F9FAFB]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {khalifes.map((khalife, index) => {
                        const isFounder = khalife.order_index === 0;
                        const isCurrent = khalife.is_current;

                        return (
                            <motion.div
                                key={khalife.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className="group"
                            >
                                <Link href={`/khalifes/${khalife.slug}`} className="block h-full">
                                    <div className={`
                                        relative h-full flex flex-col transition-all duration-500
                                        ${isFounder ? 'ring-1 ring-mouride-gold/30 rounded-2xl p-4 bg-white/50' : ''}
                                    `}>
                                        {/* Image Container */}
                                        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100 shadow-md transition-shadow duration-300 group-hover:shadow-2xl">
                                            <div
                                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                                style={{
                                                    backgroundImage: `url(${khalife.photo || '/images/placeholder-khalife.png'})`,
                                                }}
                                            />
                                            {/* Gradient Overlay - Subtle by default, darker on hover to make text pop if needed, but here we keep text below */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

                                            {/* Status Badge */}
                                            <div className="absolute top-4 left-4 flex flex-col gap-2">
                                                {isFounder && (
                                                    <span className="inline-flex items-center py-1 px-3 rounded-md bg-mouride-gold text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                                                        Fondateur
                                                    </span>
                                                )}
                                                {isCurrent && (
                                                    <span className="inline-flex items-center py-1 px-3 rounded-md bg-mouride-teal text-white text-xs font-bold uppercase tracking-wider shadow-sm animate-pulse">
                                                        Actuel
                                                    </span>
                                                )}
                                                {!isFounder && !isCurrent && (
                                                    <span className="inline-flex items-center py-1 px-3 rounded-md bg-white/90 backdrop-blur-sm text-mouride-green-dark text-xs font-bold uppercase tracking-wider shadow-sm">
                                                        {khalife.order_index}e Khalife
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="pt-6 px-2 flex-grow flex flex-col">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-medium text-mouride-gold">
                                                    {khalife.reign_start ? `${khalife.reign_start} — ${khalife.reign_end || 'Présent'}` : 'Dates inconnues'}
                                                </span>
                                            </div>

                                            <h3 className={`font-serif font-bold text-mouride-green-dark mb-2 group-hover:text-mouride-teal transition-colors ${isFounder ? 'text-3xl' : 'text-2xl'}`}>
                                                {khalife.name}
                                            </h3>

                                            <p className="text-gray-600 text-sm line-clamp-3 mb-6 leading-relaxed flex-grow">
                                                {khalife.bio_short || "Biographie à venir..."}
                                            </p>

                                            <div className="mt-auto pt-4 border-t border-gray-100 flex items-center text-mouride-teal font-medium group/btn">
                                                <span className="group-hover/btn:mr-2 transition-all duration-300">Découvrir le parcours</span>
                                                <ArrowRight className="h-4 w-4 ml-1 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
