'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Star, Users, ScrollText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { icon: Star, value: '130+', label: "Ans d'histoire" },
  { icon: Users, value: '8', label: 'Khalifes Généraux' },
  { icon: ScrollText, value: '1000+', label: 'Khassidas' },
];

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-background">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e740_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e740_1px,transparent_1px)] bg-size-[64px_64px] dark:bg-[linear-gradient(to_right,#27272a40_1px,transparent_1px),linear-gradient(to_bottom,#27272a40_1px,transparent_1px)]" />

      {/* Radial gradient accents */}
      <div className="absolute top-0 right-0 w-200 h-200 bg-linear-to-bl from-mouride-teal/8 via-mouride-green/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-150 h-150 bg-linear-to-tr from-mouride-gold/6 to-transparent rounded-full blur-3xl" />

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center lg:text-left space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mouride-green/5 dark:bg-mouride-teal/10 border border-mouride-green/10 dark:border-mouride-teal/20 text-mouride-green dark:text-mouride-teal text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-mouride-teal animate-pulse" />
                Le portail du Mouridisme
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-6xl font-extrabold tracking-tight leading-[1.1]"
            >
              <span className="text-foreground">Découvrez la voie</span>
              <br />
              <span className="bg-linear-to-r from-mouride-green via-mouride-teal to-mouride-green bg-clip-text text-transparent animate-gradient bg-size-[200%_200%]">
                de Cheikh Ahmadou Bamba
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Plongez dans l&apos;univers spirituel du Mouridisme. Une voie d&apos;excellence basée
              sur le travail, la dévotion et l&apos;amour de Dieu.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <Button
                size="lg"
                className="h-12 px-7 text-[15px] font-semibold bg-mouride-green hover:bg-mouride-green-dark text-white rounded-xl shadow-lg shadow-mouride-green/20 hover:shadow-xl hover:shadow-mouride-green/25 transition-all duration-200 w-full sm:w-auto"
                asChild
              >
                <Link href="/khalifes">
                  Explorer l&apos;Histoire
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-semibold border-border/60 hover:bg-secondary rounded-xl transition-all duration-200 w-full sm:w-auto"
                asChild
              >
                <Link href="/bibliotheque">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Lire les Khassidas
                </Link>
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-8 pt-4"
            >
              {stats.map(stat => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-mouride-green/5 dark:bg-mouride-teal/10">
                    <stat.icon className="h-5 w-5 text-mouride-green dark:text-mouride-teal" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative w-110 h-110 xl:w-120 xl:h-120">
              {/* Glow */}
              <div className="absolute inset-0 bg-linear-to-br from-mouride-teal/20 via-mouride-green/10 to-mouride-gold/15 rounded-full blur-[80px]" />

              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-mouride-green/15 dark:border-mouride-teal/15" />
              <div className="absolute -inset-10 rounded-full border border-border/30" />

              {/* Main Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-2xl shadow-mouride-green/10 ring-1 ring-border/50">
                <Image
                  src="https://pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev/images/bamba01.jpeg"
                  alt="Cheikh Ahmadou Bamba"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -right-2 bg-card border border-border rounded-2xl px-4 py-3 shadow-lg"
              >
                <p className="text-xs font-semibold text-mouride-green dark:text-mouride-teal">
                  🕌 Touba
                </p>
                <p className="text-[11px] text-muted-foreground">Ville Sainte</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
