'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Globe, Users, BookOpen } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/touba-grand-mosque.jpg" // Placeholder or use a generic pattern if image not available
                        alt="Grande Mosquée de Touba"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60" />
                </div>

                <div className="container relative z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
                            À Propos de <span className="text-mouride-gold">Mouridisme.sn</span>
                        </h1>
                        <p className="text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto font-light leading-relaxed">
                            Une plateforme dédiée à la diffusion du savoir, de la culture et des valeurs du Mouridisme à travers le monde.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-muted/20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground">
                                Notre Mission
                            </h2>
                            <div className="w-20 h-1.5 bg-mouride-green mb-8 rounded-full" />

                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                Notre mission principale est de digitaliser et de rendre accessible le patrimoine intellectuel et spirituel du Mouridisme. Nous nous efforçons de créer un pont entre la tradition et la modernité, en utilisant les technologies actuelles pour préserver et diffuser les enseignements de Cheikh Ahmadou Bamba Khadimou Rassoul.
                            </p>

                            <ul className="space-y-4 mt-8">
                                {[
                                    "Digitalisation des ouvrages et manuscrits",
                                    "Diffusion des actualités de la communauté",
                                    "Promotion des valeurs de paix et de travail",
                                    "Accessibilité mondiale du savoir mouride"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <CheckCircle2 className="h-6 w-6 text-mouride-gold shrink-0" />
                                        <span className="text-lg font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="grid grid-cols-2 gap-6"
                        >
                            <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-shadow p-6 flex flex-col items-center justify-center text-center h-48">
                                <div className="bg-primary/10 p-4 rounded-full mb-4">
                                    <Globe className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Portée Mondiale</h3>
                                <p className="text-sm text-muted-foreground">Accessible partout</p>
                            </Card>
                            <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-shadow p-6 flex flex-col items-center justify-center text-center h-48 mt-8">
                                <div className="bg-mouride-gold/10 p-4 rounded-full mb-4">
                                    <BookOpen className="h-8 w-8 text-mouride-gold" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Savoir Authentique</h3>
                                <p className="text-sm text-muted-foreground">Sources vérifiées</p>
                            </Card>
                            <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-shadow p-6 flex flex-col items-center justify-center text-center h-48 -mt-8">
                                <div className="bg-secondary/10 p-4 rounded-full mb-4">
                                    <Users className="h-8 w-8 text-secondary-foreground" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Communauté</h3>
                                <p className="text-sm text-muted-foreground">Unie et solidaire</p>
                            </Card>
                            <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-shadow p-6 flex flex-col items-center justify-center text-center h-48">
                                <div className="bg-green-100 p-4 rounded-full mb-4 dark:bg-green-900/30">
                                    <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Excellence</h3>
                                <p className="text-sm text-muted-foreground">Qualité et rigueur</p>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="py-20 bg-mouride-green text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/patterns/geometric.png')] opacity-10" />
                <div className="container mx-auto px-4 text-center relative z-10 max-w-4xl">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">Notre Vision</h2>
                    <p className="text-xl md:text-2xl font-light leading-relaxed opacity-90">
                        "Faire de Mouridisme.sn la référence numérique mondiale pour tout ce qui concerne le Mouridisme, en offrant une expérience utilisateur premium, respectueuse et enrichissante pour tous les chercheurs de savoir."
                    </p>
                </div>
            </section>

            {/* Team Section (Placeholder) */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">L'Équipe</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-16">
                        Une équipe passionnée et dévouée travaillant sans relâche pour servir la communauté.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="group">
                                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-muted">
                                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                                    {/* Replace with actual images when available */}
                                </div>
                                <h3 className="text-xl font-bold mb-1">Membre de l'équipe</h3>
                                <p className="text-mouride-gold font-medium mb-3">Rôle / Position</p>
                                <p className="text-sm text-muted-foreground px-4">
                                    Description courte du rôle et de la contribution.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
