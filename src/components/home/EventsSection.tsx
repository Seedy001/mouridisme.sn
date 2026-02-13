'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar as CalendarIcon, MapPin, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useUpcomingEvents } from '@/hooks/useEvents';
import { formatDate } from '@/lib/utils';

export function EventsSection() {
    const { data: events, isLoading } = useUpcomingEvents(3);

    // Fonction pour extraire jour et mois de la date hijri
    const parseHijriDate = (hijriDate: string | null) => {
        if (!hijriDate) return { day: '--', month: '' };
        const parts = hijriDate.split(' ');
        return {
            day: parts[0] || '--',
            month: parts.slice(1).join(' ') || ''
        };
    };

    if (isLoading) {
        return (
            <section className="py-24 bg-muted/30">
                <div className="container mx-auto px-4">
                    <Skeleton className="h-10 w-64 mb-4" />
                    <Skeleton className="h-6 w-96 mb-12" />
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <Skeleton className="h-[300px] rounded-xl" />
                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-48 rounded-xl" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-mouride-gold font-medium uppercase tracking-wider text-sm mb-2 block">
                            Calendrier & Activites
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                            Agenda Mouride
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl">
                            Les grands evenements de la communaute rythmant l'annee hegirienne.
                        </p>
                    </div>
                    <Button variant="outline" className="hidden md:flex mt-4 md:mt-0" asChild>
                        <Link href="/agenda">
                            Tout l'agenda
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Calendar Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1"
                    >
                        <Card className="h-full bg-gradient-to-br from-mouride-green to-mouride-green-dark text-white border-none overflow-hidden relative">
                            <div className="absolute inset-0 pattern-islamic opacity-10" />
                            <CardContent className="p-8 flex flex-col items-center justify-center h-full min-h-[300px] text-center relative z-10">
                                <CalendarIcon className="h-16 w-16 mb-6 opacity-80" />
                                <h3 className="text-2xl font-serif font-bold mb-2">Calendrier Hegirien</h3>
                                <p className="text-mouride-cream/80 mb-6">
                                    Widget du calendrier islamique
                                </p>
                                <div className="text-sm opacity-60 italic">
                                    (Section reservee pour integration ulterieure)
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Events List */}
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {(events as any[])?.map((event: any, index: number) => {
                            const hijri = parseHijriDate(event.hijri_date);
                            return (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="h-full hover:border-mouride-gold/50 transition-colors cursor-pointer group">
                                        <CardContent className="p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground group-hover:bg-mouride-gold/10 group-hover:text-mouride-gold transition-colors">
                                                    {event.event_type}
                                                </span>
                                                <div className="text-center">
                                                    <span className="block text-2xl font-bold font-serif text-mouride-green">
                                                        {hijri.day}
                                                    </span>
                                                    <span className="text-xs uppercase font-bold text-muted-foreground">
                                                        {hijri.month}
                                                    </span>
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-bold font-serif mb-2 group-hover:text-mouride-green transition-colors">
                                                {event.title}
                                            </h3>

                                            <div className="space-y-2 text-sm text-muted-foreground mt-4">
                                                <div className="flex items-center">
                                                    <Clock className="h-4 w-4 mr-2" />
                                                    {formatDate(event.event_date)}
                                                </div>
                                                <div className="flex items-center">
                                                    <MapPin className="h-4 w-4 mr-2" />
                                                    {event.location}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="flex items-center justify-center p-6 border-2 border-dashed border-border rounded-xl hover:bg-muted/50 transition-colors"
                        >
                            <Link href="/agenda" className="flex items-center text-muted-foreground hover:text-foreground font-medium">
                                Voir tous les evenements
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
