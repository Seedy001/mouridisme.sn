'use client';

import { motion } from 'framer-motion';
import { BookOpen, HandHeart, Heart, Globe, LucideIcon } from 'lucide-react';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    delay: number;
}

function FeatureCard({ icon: Icon, title, description, delay }: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-mouride-gold/50 hover:shadow-lg transition-all duration-300"
        >
            <div className="mb-6 inline-flex p-4 rounded-xl bg-mouride-green/10 text-mouride-green group-hover:bg-mouride-gold/10 group-hover:text-mouride-gold transition-colors">
                <Icon className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
}

export function IntroSection() {
    return (
        <section className="py-24 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-mouride-gold font-medium uppercase tracking-wider text-sm mb-2 block"
                    >
                        Notre Mission
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6"
                    >
                        L'Essence du Mouridisme
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground leading-relaxed"
                    >
                        Fondé par Serigne Touba Cheikh Ahmadou Bamba Mbacké, le Mouridisme transcende la simple confrérie : c'est une
                        école de vie spirituelle basée sur l'adoration exclusive d'Allah, l'imitation parfaite du Prophète Muhammad
                        (PSL), et le service à l'humanité à travers le travail sanctifiant.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard
                        icon={BookOpen}
                        title="Éducation Spirituelle"
                        description="Enseignements profonds basés sur le Coran et la Sunna, guidant vers l'excellence morale."
                        delay={0.1}
                    />
                    <FeatureCard
                        icon={HandHeart}
                        title="Dévotion & Travail"
                        description="L'alliance du spirituel et du travail comme acte d'adoration et service à la communauté."
                        delay={0.2}
                    />
                    <FeatureCard
                        icon={Heart}
                        title="Paix & Tolérance"
                        description="Promotion de la paix (Jâmm), de l'amour et du respect mutuel entre tous les êtres."
                        delay={0.3}
                    />
                    <FeatureCard
                        icon={Globe}
                        title="Rayonnement Mondial"
                        description="Une communauté dynamique présente sur tous les continents, portant le message universel."
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
}
