'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useKhalifes } from '@/hooks/useKhalifes';
import { ArrowRight, Star } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function KhalifesGrid() {
  const { data: khalifes, isLoading } = useKhalifes();

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured skeleton */}
          <Skeleton className="h-72 w-full rounded-2xl mb-6" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="rounded-2xl overflow-hidden border border-border/50">
                <Skeleton className="aspect-[3/4] w-full" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!khalifes || khalifes.length === 0) {
    return (
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Aucun khalife trouvé.</p>
        </div>
      </section>
    );
  }

  const founder = khalifes.find(k => k.order_index === 0);
  const others = khalifes.filter(k => k.order_index !== 0);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Founder Card */}
        {founder && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link href={`/khalifes/${founder.slug}`} className="block group">
              <div className="relative rounded-2xl overflow-hidden border border-mouride-green/20 ring-1 ring-mouride-green/10 bg-card hover:shadow-2xl transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Image side */}
                  <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] overflow-hidden bg-muted">
                    <Image
                      src={founder.photo || 'https://pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev/images/placeholder-khalife.png'}
                      alt={founder.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/10 hidden md:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent md:hidden" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-mouride-green text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Star className="h-3 w-3 fill-current" />
                        Fondateur
                      </span>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className="p-6 md:p-10 flex flex-col justify-center">
                    <span className="text-xs font-semibold text-mouride-green uppercase tracking-wider mb-3">
                      {founder.reign_start
                        ? `Fondation — ${founder.reign_start}`
                        : 'Fondateur du Mouridisme'}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-mouride-green transition-colors duration-200">
                      {founder.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3 md:line-clamp-4">
                      {founder.bio_short || 'Biographie à venir...'}
                    </p>
                    <div className="flex items-center text-mouride-green font-semibold text-sm">
                      <span>Découvrir son parcours</span>
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Khalifes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {others.map((khalife, index) => {
            const isCurrent = khalife.is_current;

            return (
              <motion.div
                key={khalife.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className="group"
              >
                <Link href={`/khalifes/${khalife.slug}`} className="block h-full">
                  <div
                    className={`relative h-full flex flex-col rounded-2xl overflow-hidden border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      isCurrent
                        ? 'border-mouride-teal/30 ring-1 ring-mouride-teal/10'
                        : 'border-border/50 hover:border-border'
                    }`}
                  >
                    {/* Image */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <Image
                        src={khalife.photo || 'https://pub-b4a94d204d6c47d39c21940c73fb5b32.r2.dev/images/placeholder-khalife.png'}
                        alt={khalife.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />

                      {/* Badge */}
                      <div className="absolute top-3 left-3">
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-md bg-mouride-teal text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            Actuel
                          </span>
                        ) : (
                          <span className="inline-flex items-center py-1 px-2 rounded-md bg-black/50 backdrop-blur-sm text-white text-[11px] font-bold shadow-sm">
                            {khalife.order_index}
                            <sup>e</sup>
                          </span>
                        )}
                      </div>

                      {/* Name + dates overlay */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-white font-bold text-sm mb-0.5 drop-shadow-lg">
                          {khalife.name}
                        </h3>
                        <span className="text-white/80 text-[11px] font-medium">
                          {khalife.reign_start
                            ? `${khalife.reign_start} — ${khalife.reign_end || 'Présent'}`
                            : ''}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-3 flex flex-col flex-grow">
                      <p className="text-muted-foreground text-xs line-clamp-2 leading-relaxed flex-grow">
                        {khalife.bio_short || 'Biographie à venir...'}
                      </p>

                      <div className="mt-2 flex items-center text-mouride-green font-medium text-xs">
                        <span>Découvrir</span>
                        <ArrowRight className="h-3 w-3 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
