'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Book, GraduationCap, ArrowRight } from 'lucide-react';

export function CTASection() {
    return (
        <section className="py-24 relative overflow-hidden bg-primary text-primary-foreground">
            {/* Background Pattern */}
            <div className="absolute inset-0 pattern-islamic opacity-10 mix-blend-soft-light" />
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />

            <div className="container mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium backdrop-blur-sm">
                        Ressources & Documentation
                    </span>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                        Approfondissez vos<br />Connaissances
                    </h2>

                    <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
                        Accédez à une richesse documentaire unique : thèses, audios, archives historiques et le réseau des Daaras.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
                        <Button size="lg" className="h-16 px-8 text-lg bg-white text-primary hover:bg-white/90 shadow-xl shadow-black/10 rounded-full group" asChild>
                            <Link href="/daras">
                                <GraduationCap className="mr-2 h-5 w-5" />
                                Les Daaras
                                <ArrowRight className="ml-2 h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </Link>
                        </Button>

                         <Button size="lg" className="h-16 px-8 text-lg bg-white text-primary hover:bg-white/90 shadow-xl shadow-black/10 rounded-full group" asChild>
                            <Link href="/bibliography">
                                <Book className="mr-2 h-5 w-5" />
                                 Bibliographie
                                <ArrowRight className="ml-2 h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </Link>
                        </Button>
                        {/* <Button variant="outline" size="lg" className="h-16 px-8 text-lg bg-white text-primary hover:bg-white/90 shadow-xl shadow-black/10 rounded-full group" asChild>
                            <Link href="/bibliography">
                                <Book className="mr-2 h-5 w-5" />
                                Bibliographie
                            </Link>
                        </Button> */}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
