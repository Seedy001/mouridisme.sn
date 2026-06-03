'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useKhalifes } from '@/hooks/useKhalifes';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function KhalifesShowcase() {
  const { data: khalifes, isLoading } = useKhalifes();

  if (isLoading) {
    return (
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-105 w-full rounded-2xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!khalifes || khalifes.length === 0) return null;

  const featuredKhalifes = khalifes.slice(0, 3);

  return (
    <section className="py-20 sm:py-28 bg-foreground dark:bg-card relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 pattern-islamic opacity-[0.03]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-white/70 text-xs font-semibold uppercase tracking-wider mb-4">
              Leadership Spirituel
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-3">
              Les Guides Spirituels
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Découvrez l&apos;histoire des Khalifes Généraux qui ont perpétué l&apos;œuvre de
              Cheikh Ahmadou Bamba.
            </p>
          </div>

          <Button
            variant="outline"
            className="hidden md:inline-flex bg-transparent border-white/20 text-white hover:bg-white hover:text-foreground rounded-xl transition-all duration-200"
            asChild
          >
            <Link href="/khalifes">
              Voir tous les Khalifes
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Khalifes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {featuredKhalifes.map((khalife, index) => (
            <motion.div
              key={khalife.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
            >
              <Link href={`/khalifes/${khalife.slug}`} className="group block">
                <div className="relative h-110 sm:h-120 rounded-2xl overflow-hidden">
                  {/* Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${khalife.photo || 'https://pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev/images/placeholder-khalife.png'})`,
                      backgroundColor: '#094338',
                    }}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <div className="inline-flex px-2.5 py-1 rounded-lg bg-mouride-gold/20 backdrop-blur-sm text-mouride-gold text-xs font-bold uppercase tracking-wide mb-3">
                      {khalife.order_index === 0
                        ? 'Fondateur'
                        : khalife.order_index === 1
                          ? '1er Khalife'
                          : `${khalife.order_index}e Khalife`}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight mb-2">
                      {khalife.name}
                    </h3>
                    <p className="text-sm text-white/70 line-clamp-2 mb-4">{khalife.bio_short}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-white group-hover:text-mouride-gold transition-colors duration-200">
                      Lire la biographie
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Button
            variant="outline"
            className="w-full bg-transparent border-white/20 text-white hover:bg-white hover:text-foreground rounded-xl transition-all duration-200"
            asChild
          >
            <Link href="/khalifes">
              Voir tous les Khalifes
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
