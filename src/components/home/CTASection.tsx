'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Book, GraduationCap, ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-foreground dark:bg-card">
      {/* Subtle background */}
      <div className="absolute inset-0 pattern-islamic opacity-[0.03]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-linear-to-b from-mouride-teal/10 to-transparent rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-white/70 text-xs font-semibold uppercase tracking-wider">
            Ressources
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Approfondissez vos
            <br />
            Connaissances
          </h2>

          <p className="text-lg text-white/50 leading-relaxed max-w-xl mx-auto">
            Accédez à une richesse documentaire unique : thèses, audios, archives historiques et le
            réseau des Daaras.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Button
              size="lg"
              className="h-13 px-8 text-[15px] font-semibold bg-white text-foreground hover:bg-white/90 rounded-xl shadow-lg transition-all duration-200"
              asChild
            >
              <Link href="/daras">
                <GraduationCap className="mr-2 h-5 w-5" />
                Les Daaras
                <ArrowRight className="ml-2 h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-13 px-8 text-[15px] font-semibold bg-transparent border-white/20 text-white hover:bg-white/10 rounded-xl transition-all duration-200"
              asChild
            >
              <Link href="/bibliotheque">
                <Book className="mr-2 h-5 w-5" />
                Bibliographie
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
