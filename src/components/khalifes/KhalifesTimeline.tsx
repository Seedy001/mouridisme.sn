'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useKhalifes } from '@/hooks/useKhalifes';

export function KhalifesTimeline() {
  const { data: khalifes, isLoading } = useKhalifes();

  if (isLoading || !khalifes || khalifes.length === 0) {
    return null;
  }

  // Ensure chronological order
  const sortedKhalifes = [...khalifes].sort((a, b) => a.order_index - b.order_index);

  return (
    <section className="py-10 md:py-10 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-mouride-green/10 rounded-full blur-3xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6 relative z-10"
          >
            <span className="inline-flex items-center gap-2 text-mouride-green font-bold tracking-wide text-sm uppercase px-4 py-2 bg-mouride-green/10 rounded-full border border-mouride-green/20">
              <div className="w-2 h-2 bg-mouride-green rounded-full" />
              Chronologie
            </span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 relative z-10">
            Lignée du Khalifat
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto relative z-10">
            Une chaîne spirituelle ininterrompue guidant la communauté Mouride depuis plus d&#39;un
            siècle.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-mouride-green/0 via-mouride-green/40 to-mouride-green/0" />

          {sortedKhalifes.map((khalife, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={khalife.id}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative flex items-center mb-16 last:mb-0 ${
                  isEven ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`w-1/2 ${isEven ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                  <Link
                    href={`/khalifes/${khalife.slug}`}
                    className="group block inline-block max-w-md"
                  >
                    <div className="transition-all duration-300 group-hover:transform group-hover:-translate-y-1">
                      <span
                        className={`
                                                inline-block mb-2 text-xs font-bold px-3 py-1 rounded-lg border text-mouride-green border-mouride-green/30 bg-mouride-green/5
                                                ${khalife.is_current ? 'bg-mouride-teal/10 text-mouride-teal border-mouride-teal/30' : ''}
                                            `}
                      >
                        {khalife.order_index === 0
                          ? `Fondateur • ${khalife.death_date ? (khalife.death_date.includes(' ') ? khalife.death_date.split(' ').pop() : khalife.death_date) : khalife.reign_end || '1927'}`
                          : `${khalife.reign_start || '?'} — ${khalife.reign_end || 'Présent'}`}
                      </span>

                      <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-mouride-teal transition-colors mb-2">
                        {khalife.name}
                      </h3>

                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {khalife.bio_short}
                      </p>
                    </div>
                  </Link>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div
                    className={`
                                        w-5 h-5 rounded-full border-[3px] border-background shadow-lg transition-all duration-500
                                        ${khalife.is_current ? 'bg-mouride-teal scale-125' : 'bg-mouride-green group-hover:scale-110'}
                                    `}
                  >
                    {khalife.is_current && (
                      <div className="absolute inset-0 rounded-full bg-mouride-teal animate-pulse opacity-75" />
                    )}
                  </div>
                </div>

                {/* Date/Context (Empty side) */}
                <div className={`w-1/2 ${isEven ? 'pl-12 text-left' : 'pr-12 text-right'}`}>
                  <span className="text-8xl font-bold text-foreground/5 select-none">
                    {index + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
