'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Scroll, ArrowRight, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useFeaturedKhassidas } from '@/hooks/useKhassidas';

export function KhassidasSection() {
  const { data: khassidas, isLoading } = useFeaturedKhassidas(4);

  if (isLoading) {
    return (
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Skeleton className="h-8 w-48 mb-4 rounded-lg" />
          <Skeleton className="h-5 w-80 mb-12 rounded-lg" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-56 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-mouride-gold/3 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-mouride-gold/5 border border-mouride-gold/10 text-mouride-gold text-xs font-semibold uppercase tracking-wider mb-4">
              Poésie Spirituelle
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold mb-3 text-foreground">
              Khassidas Populaires
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Les écrits de Cheikh Ahmadou Bamba, une source inépuisable de bénédictions et de
              connaissances.
            </p>
          </div>
          <Button
            variant="ghost"
            className="hidden md:inline-flex text-mouride-green dark:text-mouride-teal hover:bg-mouride-green/5 font-semibold rounded-xl"
            asChild
          >
            <Link href="/bibliotheque">
              Bibliothèque complète
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Khassidas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {khassidas?.map((khassida, index) => (
            <motion.div
              key={khassida.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
            >
              <div className="group h-full p-6 rounded-2xl bg-card border border-border/50 hover:border-mouride-green/20 dark:hover:border-mouride-teal/20 hover:shadow-lg hover:shadow-mouride-green/5 transition-all duration-250 flex flex-col">
                {/* Icon */}
                <div className="mb-5 p-3 rounded-xl bg-mouride-gold/5 w-fit group-hover:scale-110 transition-transform duration-250">
                  <Scroll className="h-6 w-6 text-mouride-gold" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <span className="text-xs font-semibold text-mouride-teal mb-2 block uppercase tracking-wide">
                    {khassida.category}
                  </span>
                  <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-mouride-green dark:group-hover:text-mouride-teal transition-colors duration-200">
                    {khassida.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {khassida.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-5 pt-4 border-t border-border/50 flex justify-between items-center text-sm font-semibold">
                  <Link
                    href={`/khassidas/${khassida.slug}`}
                    className="flex items-center text-muted-foreground hover:text-mouride-green dark:hover:text-mouride-teal transition-colors duration-200"
                  >
                    <FileText className="mr-1.5 h-4 w-4" />
                    Lire
                  </Link>
                  {khassida.pdf_url && (
                    <a
                      href={khassida.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      <Download className="mr-1.5 h-4 w-4" />
                      PDF
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full rounded-xl font-semibold" asChild>
            <Link href="/bibliotheque">Voir toute la bibliothèque</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
