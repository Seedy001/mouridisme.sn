'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useKhalifes } from '@/hooks/useKhalifes';

export function KhalifesTimeline() {
    const { data: khalifes, isLoading } = useKhalifes();

    if (isLoading || !khalifes || khalifes.length === 0) {
        return null;
    }

    // Ensure chronological order
    const sortedKhalifes = [...khalifes].sort((a, b) => a.order_index - b.order_index);

    return (
        <section className="py-20 md:py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-mouride-gold/10 rounded-full blur-2xl" />
                    <span className="inline-block text-mouride-gold font-bold tracking-wider text-sm uppercase mb-3 relative z-10">
                        Histoire & Succession
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-mouride-green-dark mb-4 relative z-10">
                        Chronologie du Khalifat
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto relative z-10">
                        Une chaîne spirituelle ininterrompue guidant la communauté Mouride depuis plus d'un siècle.
                    </p>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Timeline Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-mouride-gold/0 via-mouride-gold/50 to-mouride-gold/0" />

                    {sortedKhalifes.map((khalife, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div
                                key={khalife.id}
                                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className={`relative flex items-center mb-16 last:mb-0 ${isEven ? 'flex-row' : 'flex-row-reverse'
                                    }`}
                            >
                                {/* Content Card */}
                                <div className={`w-1/2 ${isEven ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                                    <Link href={`/khalifes/${khalife.slug}`} className="group block inline-block max-w-md">
                                        <div className="transition-all duration-300 group-hover:transform group-hover:-translate-y-1">
                                            <span className={`
                                                inline-block mb-2 text-xs font-bold px-2 py-1 rounded border border-mouride-gold/30 text-mouride-gold
                                                ${khalife.is_current ? 'bg-mouride-teal/10 text-mouride-teal border-mouride-teal/30' : ''}
                                            `}>
                                                {khalife.order_index === 0 ? (
                                                    `Fondateur • ${khalife.death_date ? (khalife.death_date.includes(' ') ? khalife.death_date.split(' ').pop() : khalife.death_date) : (khalife.reign_end || '1927')}`
                                                ) : (
                                                    `${khalife.reign_start || '?'} — ${khalife.reign_end || 'Présent'}`
                                                )}
                                            </span>

                                            <h3 className="text-xl md:text-2xl font-serif font-bold text-mouride-green-dark group-hover:text-mouride-teal transition-colors mb-2">
                                                {khalife.name}
                                            </h3>

                                            <p className="text-gray-500 text-sm line-clamp-2">
                                                {khalife.bio_short}
                                            </p>
                                        </div>
                                    </Link>
                                </div>

                                {/* Timeline Dot */}
                                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                                    <div className={`
                                        w-6 h-6 rounded-full border-4 border-white shadow-lg transition-all duration-500
                                        ${khalife.is_current ? 'bg-mouride-teal scale-125' : 'bg-mouride-gold group-hover:scale-110'}
                                    `}>
                                        {khalife.is_current && (
                                            <div className="absolute inset-0 rounded-full bg-mouride-teal animate-ping opacity-50" />
                                        )}
                                    </div>
                                </div>

                                {/* Date/Context (Empty side) */}
                                <div className={`w-1/2 ${isEven ? 'pl-12 text-left' : 'pr-12 text-right'}`}>
                                    <span className="text-8xl font-serif font-bold text-gray-100 select-none opacity-50">
                                        {index + 1}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
