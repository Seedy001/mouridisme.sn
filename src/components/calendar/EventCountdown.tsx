'use client';

import { useState, useEffect } from 'react';
import { useEvents } from '@/hooks/useEvents';
import { getGregorianDate, getHijriDate } from '@/lib/hijri';
import { MourideEvent } from '@/lib/constants';
import { Clock, Loader2 } from 'lucide-react';

export function EventCountdown() {
  const { data: events, isLoading } = useEvents();
  const [nextEvent, setNextEvent] = useState<{
    event: MourideEvent;
    date: Date;
    timeLeft: any;
  } | null>(null);

  useEffect(() => {
    if (!events || events.length === 0) return;

    const calculateNextEvent = () => {
      const today = new Date();
      const hijriToday = getHijriDate(today);

      let closestEvent: MourideEvent | null = null;
      let closestDate: Date | null = null;
      let minDiff = Infinity;

      events.forEach((event: MourideEvent) => {
        let targetYear = hijriToday.year;

        if (
          event.hijriMonth < hijriToday.month ||
          (event.hijriMonth === hijriToday.month && event.hijriDay < hijriToday.day)
        ) {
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
        const days = Math.floor(minDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((minDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((minDiff % (1000 * 60 * 60)) / (1000 * 60));

        setNextEvent({
          event: closestEvent,
          date: closestDate!,
          timeLeft: { days, hours, minutes },
        });
      }
    };

    calculateNextEvent();
    const interval = setInterval(calculateNextEvent, 60000);
    return () => clearInterval(interval);
  }, [events]);

  if (isLoading && !nextEvent) {
    return (
      <div className="rounded-2xl border border-border/50 bg-card p-8 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-mouride-green" />
      </div>
    );
  }

  if (!nextEvent) return null;

  return (
    <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
      {/* Top accent */}
      <div className="h-1 bg-gradient-to-r from-mouride-green via-mouride-teal to-mouride-green" />

      <div className="p-5 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-mouride-green/10 text-mouride-green rounded-full text-xs font-semibold mb-4">
          <Clock className="w-3 h-3" />
          Prochain Événement
        </div>

        <h3 className="text-xl font-bold text-foreground mb-1.5">{nextEvent.event.name}</h3>

        <p className="text-muted-foreground text-sm mb-5 italic leading-relaxed">
          {nextEvent.event.description}
        </p>

        {/* Countdown boxes */}
        <div className="grid grid-cols-3 gap-2.5 mb-5">
          <div className="bg-mouride-green rounded-xl p-3 text-white">
            <span className="block text-2xl font-bold leading-none">{nextEvent.timeLeft.days}</span>
            <span className="text-[10px] uppercase font-medium opacity-70 mt-1 block">Jours</span>
          </div>
          <div className="bg-mouride-teal rounded-xl p-3 text-white">
            <span className="block text-2xl font-bold leading-none">
              {nextEvent.timeLeft.hours}
            </span>
            <span className="text-[10px] uppercase font-medium opacity-70 mt-1 block">Heures</span>
          </div>
          <div className="bg-foreground rounded-xl p-3 text-background">
            <span className="block text-2xl font-bold leading-none">
              {nextEvent.timeLeft.minutes}
            </span>
            <span className="text-[10px] uppercase font-medium opacity-70 mt-1 block">Minutes</span>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          Prévu le{' '}
          <span className="font-medium text-foreground">
            {nextEvent.date.toLocaleDateString('fr-SN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
          <br />
          <span className="text-[11px] italic">
            (Date approximative selon l&apos;apparition lunaire)
          </span>
        </div>
      </div>
    </div>
  );
}
