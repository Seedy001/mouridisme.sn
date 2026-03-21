'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar as CalendarIcon, MapPin, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useUpcomingEvents } from '@/hooks/useEvents';
import { formatDate } from '@/lib/utils';

export function EventsSection() {
  const { data: events, isLoading } = useUpcomingEvents(3);

  const parseHijriDate = (hijriDate: string | null) => {
    if (!hijriDate) return { day: '--', month: '' };
    const parts = hijriDate.split(' ');
    return {
      day: parts[0] || '--',
      month: parts.slice(1).join(' ') || '',
    };
  };

  if (isLoading) {
    return (
      <section className="py-20 sm:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Skeleton className="h-8 w-48 mb-4 rounded-lg" />
          <Skeleton className="h-5 w-80 mb-12 rounded-lg" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Skeleton className="h-80 rounded-2xl" />
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-52 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-mouride-gold/5 border border-mouride-gold/10 text-mouride-gold text-xs font-semibold uppercase tracking-wider mb-4">
              Calendrier
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold mb-3 text-foreground">
              Agenda Mouride
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Les grands événements de la communauté rythmant l&apos;année hégirienne.
            </p>
          </div>
          <Button
            variant="outline"
            className="hidden md:inline-flex rounded-xl font-semibold"
            asChild
          >
            <Link href="/calendrier">
              Tout l&apos;agenda
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* Calendar Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-1"
          >
            <div className="h-full bg-linear-to-br from-mouride-green to-mouride-green-dark text-white rounded-2xl overflow-hidden relative p-8 flex flex-col items-center justify-center min-h-80 text-center">
              <div className="absolute inset-0 pattern-islamic opacity-[0.05]" />
              <div className="relative z-10">
                <div className="mb-6 p-4 rounded-2xl bg-white/10 inline-flex">
                  <CalendarIcon className="h-10 w-10 text-white/80" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Calendrier Hégirien</h3>
                <p className="text-white/60 text-sm max-w-50">Widget du calendrier islamique</p>
              </div>
            </div>
          </motion.div>

          {/* Events List */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
            {(events as any[])?.map((event: any, index: number) => {
              const hijri = parseHijriDate(event.hijri_date);
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
                >
                  <div className="group h-full p-6 rounded-2xl bg-card border border-border/50 hover:border-mouride-green/20 dark:hover:border-mouride-teal/20 hover:shadow-lg hover:shadow-mouride-green/5 transition-all duration-250">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-2.5 py-1 rounded-lg bg-secondary text-xs font-semibold text-muted-foreground group-hover:bg-mouride-green/5 group-hover:text-mouride-green dark:group-hover:bg-mouride-teal/10 dark:group-hover:text-mouride-teal transition-colors duration-200">
                        {event.event_type}
                      </span>
                      <div className="text-right">
                        <span className="block text-2xl font-extrabold text-mouride-green dark:text-mouride-teal leading-none">
                          {hijri.day}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wide">
                          {hijri.month}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-mouride-green dark:group-hover:text-mouride-teal transition-colors duration-200">
                      {event.title}
                    </h3>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        <span>{formatDate(event.event_date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* See all events card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
            >
              <Link
                href="/calendrier"
                className="flex items-center justify-center h-full min-h-35 p-6 border-2 border-dashed border-border rounded-2xl hover:border-mouride-green/30 hover:bg-mouride-green/2 transition-all duration-200 group"
              >
                <span className="flex items-center text-muted-foreground group-hover:text-mouride-green dark:group-hover:text-mouride-teal font-semibold text-sm transition-colors duration-200">
                  Voir tous les événements
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
