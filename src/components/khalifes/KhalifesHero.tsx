'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function KhalifesHero() {
    return (
        <section className="relative pt-32 pb-32 bg-[#094338] text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: 'url("/images/patterns/islamic-geometric.png")', // Assurez-vous que ce pattern existe ou utilisez une classe CSS
                    backgroundSize: '300px'
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B5345] to-[#094338] opacity-90" />

            {/* Animated decorative circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-mouride-gold/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-mouride-teal/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Breadcrumb */}
                <nav className="flex items-center text-sm text-white/70 mb-8 max-w-3xl mx-auto text-center justify-center">
                    <Link href="/" className="hover:text-mouride-gold transition-colors">
                        Accueil
                    </Link>
                    <ChevronRight className="h-4 w-4 mx-2 text-mouride-gold" />
                    <span className="text-white font-medium">Khalifes</span>
                </nav>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center justify-center py-1.5 px-4 rounded-full bg-white/10 border border-mouride-gold/30 text-mouride-gold text-sm font-medium backdrop-blur-sm mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-mouride-gold mr-2 animate-pulse" />
                        Lignée Spirituelle
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">
                        Les Gardiens du <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-mouride-gold to-yellow-200">
                            Mouridisme
                        </span>
                    </h1>

                    <p className="text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto font-light">
                        Explorez la chaîne ininterrompue des guides suprêmes qui perpétuent
                        l'héritage lumineux de <span className="font-medium text-white">Cheikh Ahmadou Bamba</span> à travers les générations.
                    </p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-mouride-gold to-white/0" />
            </motion.div>
        </section>
    );
}
