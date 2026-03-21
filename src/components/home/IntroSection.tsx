'use client';

import { motion } from 'framer-motion';
import { BookOpen, HandHeart, Heart, Globe, LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      className="group relative p-6 sm:p-8 rounded-2xl bg-card border border-border/50 hover:border-mouride-green/20 dark:hover:border-mouride-teal/20 hover:shadow-lg hover:shadow-mouride-green/5 transition-all duration-250"
    >
      <div className="mb-5 inline-flex p-3 rounded-xl bg-mouride-green/5 dark:bg-mouride-teal/10 text-mouride-green dark:text-mouride-teal group-hover:scale-110 transition-transform duration-250">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-[15px] leading-relaxed">{description}</p>
    </motion.div>
  );
}

const features = [
  {
    icon: BookOpen,
    title: 'Éducation Spirituelle',
    description:
      "Enseignements profonds basés sur le Coran et la Sunna, guidant vers l'excellence morale.",
  },
  {
    icon: HandHeart,
    title: 'Dévotion & Travail',
    description:
      "L'alliance du spirituel et du travail comme acte d'adoration et service à la communauté.",
  },
  {
    icon: Heart,
    title: 'Paix & Tolérance',
    description: "Promotion de la paix, de l'amour et du respect mutuel entre tous les êtres.",
  },
  {
    icon: Globe,
    title: 'Rayonnement Mondial',
    description:
      'Une communauté dynamique présente sur tous les continents, portant le message universel.',
  },
];

export function IntroSection() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-mouride-green/5 dark:bg-mouride-teal/10 border border-mouride-green/10 dark:border-mouride-teal/20 text-mouride-green dark:text-mouride-teal text-xs font-semibold uppercase tracking-wider mb-4"
          >
            Notre Mission
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold mb-5 text-foreground"
          >
            L&apos;Essence du Mouridisme
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-muted-foreground text-lg leading-relaxed"
          >
            Fondé par Cheikh Ahmadou Bamba Mbacké, le Mouridisme est une école de vie spirituelle
            basée sur l&apos;adoration d&apos;Allah, l&apos;imitation du Prophète Muhammad (PSL), et
            le service à l&apos;humanité.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
