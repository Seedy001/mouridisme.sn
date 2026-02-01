'use client';

import { useState, useEffect } from 'react';
import { useEvents } from '@/hooks/useEvents';
import { getGregorianDate, getHijriDate } from '@/lib/hijri';
import { MourideEvent } from '@/lib/constants';
import { motion } from 'framer-motion';
import { Clock, Loader2 } from 'lucide-react';

export function EventCountdown() {
    const { data: events, isLoading } = useEvents();
    const [nextEvent, setNextEvent] = useState<{ event: MourideEvent, date: Date, timeLeft: any } | null>(null);

    useEffect(() => {
        if (!events || events.length === 0) return;

        const calculateNextEvent = () => {
            const today = new Date();
            const hijriToday = getHijriDate(today);

            // Find next event
            let closestEvent: MourideEvent | null = null;
            let closestDate: Date | null = null;
            let minDiff = Infinity;

            events.forEach((event: MourideEvent) => {
                // Determine year for the event (current Hijri year or next)
                let targetYear = hijriToday.year;

                // If event month/day passed, try next year
                if (event.hijriMonth < hijriToday.month || (event.hijriMonth === hijriToday.month && event.hijriDay < hijriToday.day)) {
                    targetYear++;
                }

                const eventDate = getGregorianDate(targetYear, event.hijriMonth, event.hijriDay);
                const diff = eventDate.getTime() - today.getTime();

                if (diff > 0 && diff < minDiff) {
                    minDiff = diff;
                    closestEvent = event;
                    closestDate = eventDate;
                }
            });

            if (closestEvent && closestDate) {
                // Calculate breakdown
                const days = Math.floor(minDiff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((minDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((minDiff % (1000 * 60 * 60)) / (1000 * 60));

                setNextEvent({ event: closestEvent, date: closestDate!, timeLeft: { days, hours, minutes } });
            }
        };

        calculateNextEvent();
        const interval = setInterval(calculateNextEvent, 60000); // Update every minute
        return () => clearInterval(interval);
    }, [events]);

    if (isLoading && !nextEvent) {
        return (
            <div className="bg-white rounded-2xl shadow-xl border border-mouride-gold/20 p-8 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-mouride-gold" />
            </div>
        );
    }

    if (!nextEvent) return null;

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-mouride-gold/20 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-mouride-green to-mouride-gold" />

            <div className="p-6 md:p-8 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-mouride-green/10 text-mouride-green rounded-full text-sm font-bold mb-4">
                    <Clock className="w-4 h-4" />
                    Prochain Événement
                </div>

                <h3 className="text-2xl md:text-3xl font-serif font-bold text-mouride-green-dark mb-2">
                    {nextEvent.event.name}
                </h3>

                <p className="text-gray-600 mb-6 italic">
                    {nextEvent.event.description}
                </p>

                <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
                    <div className="bg-mouride-green text-white p-3 rounded-xl">
                        <span className="block text-2xl md:text-3xl font-bold">{nextEvent.timeLeft.days}</span>
                        <span className="text-xs uppercase opacity-80">Jours</span>
                    </div>
                    <div className="bg-mouride-teal text-white p-3 rounded-xl">
                        <span className="block text-2xl md:text-3xl font-bold">{nextEvent.timeLeft.hours}</span>
                        <span className="text-xs uppercase opacity-80">Heures</span>
                    </div>
                    <div className="bg-mouride-gold text-white p-3 rounded-xl">
                        <span className="block text-2xl md:text-3xl font-bold">{nextEvent.timeLeft.minutes}</span>
                        <span className="text-xs uppercase opacity-80">Minutes</span>
                    </div>
                </div>

                <div className="mt-6 text-sm text-gray-500">
                    Prévu le : <span className="font-medium text-gray-900">
                        {nextEvent.date.toLocaleDateString('fr-SN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    <br />
                    <span className="opacity-75">(Date approximative selon l'apparition lunaire)</span>
                </div>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ backgroundImage: 'url("/images/patterns/islamic-geometric.png")', backgroundSize: '200px' }}
            />
        </div>
    );
}
