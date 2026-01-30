'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
            {/* Background Pattern */}
            <div className="absolute inset-0 pattern-islamic opacity-10" />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

            <div className="container relative z-10 px-4 py-12 md:py-24 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Column: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left space-y-8 lg:pl-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="inline-block px-4 py-1.5 rounded-full border border-mouride-gold/30 bg-mouride-gold/5 text-mouride-gold text-sm font-medium"
                        >
                            🕌 Mouridisme
                        </motion.div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight leading-tight">
                            <span className="block text-foreground mb-2">Découvrez la Lumière</span>
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-mouride-green via-mouride-teal to-mouride-gold animate-pulse-glow">
                                du Mouridisme
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Plongez dans l'univers spirituel de <span className="text-mouride-green font-semibold">Cheikh Ahmadou Bamba</span>, fondateur du Mouridisme. Une voie d'excellence basée sur le travail, la dévotion et l'amour de Dieu.
                        </p>

                        <div className="grid grid-cols-3 gap-4 border-y border-border/50 py-6 max-w-lg mx-auto lg:mx-0">
                            <div className="text-center lg:text-left">
                                <div className="text-2xl font-bold font-serif text-mouride-gold">130+</div>
                                <div className="text-xs text-muted-foreground uppercase tracking-wide">Ans d'Histoire</div>
                            </div>
                            <div className="text-center lg:text-left border-l border-border/50 pl-4">
                                <div className="text-2xl font-bold font-serif text-mouride-gold">8</div>
                                <div className="text-xs text-muted-foreground uppercase tracking-wide">Khalifes</div>
                            </div>
                            <div className="text-center lg:text-left border-l border-border/50 pl-4">
                                <div className="text-2xl font-bold font-serif text-mouride-gold">1000+</div>
                                <div className="text-xs text-muted-foreground uppercase tracking-wide">Khassidas</div>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                        >
                            <Button size="lg" className="h-12 px-8 text-lg bg-mouride-green hover:bg-mouride-green-dark text-white rounded-full group transition-all duration-300 hover:scale-105" asChild>
                                <Link href="/khalifes">
                                    Explorer l'Histoire
                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </Button>

                            <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-2 hover:bg-muted rounded-full group transition-all duration-300 hover:scale-105" asChild>
                                <Link href="/khassidas">
                                    <BookOpen className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                                    Lire les Khassidas
                                </Link>
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="relative hidden lg:block flex justify-center"
                    >
                        <div className="relative w-[450px] h-[450px] xl:w-[500px] xl:h-[500px] mx-auto">
                            {/* Decorative Circles */}
                            <div className="absolute inset-0 rounded-full border border-mouride-gold/20 scale-110 animate-pulse-slow" />
                            <div className="absolute inset-0 rounded-full border border-dashed border-mouride-green/20 scale-125 animate-spin-slow" />

                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-mouride-gold/20 rounded-full blur-[100px]" />

                            {/* Main Image Container */}
                            <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-background shadow-2xl">
                                <Image
                                    src="/images/bamba01.jpeg"
                                    alt="Cheikh Ahmadou Bamba"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                    priority
                                />
                            </div>

                            {/* Floating Badges/Decorations could go here */}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Mobile Image (Visible only on small screens, maybe simpler) */}
            <div className="lg:hidden absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none z-0">
                <Image
                    src="/images/bamba01.jpeg"
                    alt="Background"
                    fill
                    className="object-cover"
                />
            </div>
        </section>
    );
}
