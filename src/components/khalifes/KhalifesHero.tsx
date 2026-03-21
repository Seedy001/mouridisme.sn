'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function KhalifesHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative pt-20 pb-16 overflow-hidden bg-background">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 dark:opacity-20" />

      {/* Enhanced Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-mouride-green/25 to-transparent rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-mouride-teal/15 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-mouride-green/10 to-mouride-teal/10 rounded-full blur-3xl opacity-50" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-5xl mx-auto text-center"
        >
          {/* Pill Badge */}
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
              className="flex items-center gap-2 bg-mouride-green/10 dark:bg-mouride-green/20 text-mouride-green px-5 py-2.5 rounded-full border border-mouride-green/20 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <motion.div
                className="w-2 h-2 bg-mouride-green rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-semibold tracking-wide">Lignée Spirituelle</span>
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-2">
              Les Gardiens du
            </h1>
            <motion.h2
              initial={{ backgroundPosition: '0% center' }}
              animate={{ backgroundPosition: '200% center' }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-mouride-green via-mouride-teal to-mouride-green bg-clip-text text-transparent bg-size-200 animate-gradient-shift"
            >
              Mouridisme
            </motion.h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            Explorez la chaîne ininterrompue des guides suprêmes qui perpétuent l&#39;héritage lumineux
            de <span className="font-semibold text-mouride-green">Cheikh Ahmadou Bamba</span> à
            travers les générations. Une ligne de sagesse et de dévouement spirituel.
          </motion.p>

          {/* CTA Button (Optional) */}
          <motion.div variants={itemVariants} className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-mouride-green text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:bg-mouride-green/90 transition-all duration-300"
            >
              Découvrir la Lignée
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, borderColor: '#18a368' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-mouride-green text-mouride-green rounded-xl font-semibold hover:bg-mouride-green/5 transition-all duration-300"
            >
              En Savoir Plus
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Scroll
          </p>
          <div className="w-[1px] h-8 bg-gradient-to-b from-mouride-green/50 via-mouride-green to-mouride-green/5 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
