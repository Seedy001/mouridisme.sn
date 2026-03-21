'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Globe, Users, BookOpen, Sparkles, Target } from 'lucide-react';

export default function AboutPageClient() {
  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 dark:opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-mouride-green/25 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-mouride-green/10 to-mouride-teal/10 rounded-full blur-3xl opacity-50" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-block mb-5"
            >
              <div className="flex items-center gap-2 bg-mouride-green/10 dark:bg-mouride-green/20 text-mouride-green px-4 py-1.5 rounded-full border border-mouride-green/20">
                <div className="w-1.5 h-1.5 bg-mouride-green rounded-full animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Notre Présentation
                </span>
              </div>
            </motion.div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              À Propos de{' '}
              <span className="bg-gradient-to-r from-mouride-green via-mouride-teal to-mouride-green bg-clip-text text-transparent">
                Mouridisme.sn
              </span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Une plateforme numérique dédiée à la diffusion du savoir, de la culture et des valeurs
              du Mouridisme
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 text-mouride-green text-sm font-semibold uppercase tracking-wide mb-4">
                <Target className="h-4 w-4" />
                Notre Mission
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Connecter le Savoir Mouride au Monde
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-mouride-green to-mouride-teal rounded-full mb-6" />

              <p className="text-muted-foreground mb-6 leading-relaxed">
                Notre mission principale est de digitaliser et de rendre accessible le patrimoine
                intellectuel et spirituel du Mouridisme. Nous utilisons les technologies actuelles
                pour préserver et diffuser les enseignements de Cheikh Ahmadou Bamba à travers le
                monde.
              </p>

              <ul className="space-y-3">
                {[
                  'Digitalisation des ouvrages et manuscrits authentiques',
                  'Diffusion des actualités de la communauté mouride',
                  'Promotion des valeurs de paix et de travail',
                  'Accessibilité mondiale du savoir spirituel',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-mouride-green shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Values Cards Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {/* Global Reach */}
              <div className="rounded-2xl border border-border/50 bg-card p-5 flex flex-col items-center justify-center text-center hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-mouride-green/10 flex items-center justify-center mb-3">
                  <Globe className="h-5 w-5 text-mouride-green" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Portée Mondiale</h3>
                <p className="text-xs text-muted-foreground">Accessible partout</p>
              </div>

              {/* Knowledge */}
              <div className="rounded-2xl border border-border/50 bg-card p-5 flex flex-col items-center justify-center text-center hover:shadow-lg transition-all duration-300 mt-6">
                <div className="w-12 h-12 rounded-xl bg-mouride-teal/10 flex items-center justify-center mb-3">
                  <BookOpen className="h-5 w-5 text-mouride-teal" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Savoir Authentique</h3>
                <p className="text-xs text-muted-foreground">Sources vérifiées</p>
              </div>

              {/* Community */}
              <div className="rounded-2xl border border-border/50 bg-card p-5 flex flex-col items-center justify-center text-center hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-mouride-green/10 flex items-center justify-center mb-3">
                  <Users className="h-5 w-5 text-mouride-green" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Communauté</h3>
                <p className="text-xs text-muted-foreground">Unie et solidaire</p>
              </div>

              {/* Excellence */}
              <div className="rounded-2xl border border-border/50 bg-card p-5 flex flex-col items-center justify-center text-center hover:shadow-lg transition-all duration-300 mt-6">
                <div className="w-12 h-12 rounded-xl bg-mouride-teal/10 flex items-center justify-center mb-3">
                  <Sparkles className="h-5 w-5 text-mouride-teal" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">Excellence</h3>
                <p className="text-xs text-muted-foreground">Qualité et rigueur</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-mouride-green/5 via-mouride-teal/5 to-mouride-green/5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-mouride-green/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-mouride-teal/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 text-mouride-green text-sm font-semibold uppercase tracking-wide mb-4">
              <Target className="h-4 w-4" />
              Notre Vision
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground">
              Référence Numérique Mondiale du Mouridisme
            </h2>

            <div className="rounded-2xl border border-mouride-green/20 bg-card/50 backdrop-blur p-8 md:p-10">
              <p className="text-lg md:text-xl font-light text-foreground leading-relaxed">
                Faire de Mouridisme.sn la référence numérique mondiale pour tout ce qui concerne le
                Mouridisme, en offrant une expérience utilisateur premium, respectueuse et
                enrichissante pour tous les chercheurs de savoir.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section (Placeholder) */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 text-mouride-green text-sm font-semibold uppercase tracking-wide mb-3">
              <Users className="h-4 w-4" />
              L'Équipe
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">
              Une Équipe Dévouée
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Une équipe passionnée travaillant sans relâche pour servir la communauté mouride
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[1, 2, 3].map((i, index) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative w-40 h-40 mx-auto mb-4 rounded-2xl overflow-hidden bg-muted border border-border/50">
                  <div className="absolute inset-0 bg-gradient-to-br from-mouride-green/20 to-mouride-teal/20 animate-pulse" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Membre de l'équipe</h3>
                <p className="text-sm text-mouride-green font-medium mb-2">Rôle / Position</p>
                <p className="text-sm text-muted-foreground px-2">
                  Description courte du rôle et de la contribution.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
