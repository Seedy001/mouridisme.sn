'use client';

import { useState, useEffect } from 'react';
import { getHijriDate, getHijriMonthGrid, HIJRI_MONTHS_FR } from '@/lib/hijri';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useEvents } from '@/hooks/useEvents';

export function HijriCalendar() {
  const { data: events } = useEvents();
  const [viewDate, setViewDate] = useState<{ month: number; year: number } | null>(null);
  const [days, setDays] = useState<any[]>([]);

  useEffect(() => {
    const today = getHijriDate();
    if (!viewDate) {
      setViewDate({ month: today.month, year: today.year });
    }
  }, [viewDate]);

  useEffect(() => {
    if (viewDate) {
      const grid = getHijriMonthGrid(viewDate.year, viewDate.month);
      setDays(grid);
    }
  }, [viewDate]);

  const changeMonth = (delta: number) => {
    if (!viewDate) return;

    let newMonth = viewDate.month + delta;
    let newYear = viewDate.year;

    if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    } else if (newMonth < 1) {
      newMonth = 12;
      newYear--;
    }

    setViewDate({ month: newMonth, year: newYear });
  };

  if (!viewDate)
    return <div className="p-8 text-center text-muted-foreground">Chargement du calendrier...</div>;

  const currentMonthName = HIJRI_MONTHS_FR[viewDate.month - 1];

  return (
    <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
      {/* Header */}
      <div className="bg-mouride-green p-5 flex items-center justify-between text-white">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => changeMonth(-1)}
          className="hover:bg-white/20 text-white h-9 w-9"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <div className="text-center">
          <h2 className="text-xl md:text-2xl font-bold">
            {currentMonthName} {viewDate.year}
          </h2>
          <p className="opacity-70 text-xs mt-0.5 font-medium tracking-wide">Calendrier Hégirien</p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => changeMonth(1)}
          className="hover:bg-white/20 text-white h-9 w-9"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Grid */}
      <div className="p-4 md:p-5">
        <div className="grid grid-cols-7 gap-1 mb-3">
          {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(d => (
            <div
              key={d}
              className="text-center text-[11px] font-semibold text-muted-foreground uppercase tracking-wider py-1.5"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {/* Empty slots for start offset */}
          {Array.from({ length: days[0]?.gregorian.getDay() || 0 }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {days.map((day, i) => {
            const isToday = new Date().toDateString() === day.gregorian.toDateString();

            const event = events?.find(
              (e: any) => e.hijriDay === day.hijri.day && e.hijriMonth === day.hijri.month
            );

            const isEvent = !!event;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.008 }}
                className={`
                                    relative aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group
                                    ${
                                      isToday
                                        ? 'bg-mouride-green text-white shadow-md ring-2 ring-mouride-green/30 ring-offset-2 ring-offset-background'
                                        : isEvent
                                          ? 'bg-mouride-teal/10 text-mouride-teal border border-mouride-teal/30 hover:bg-mouride-teal/20'
                                          : 'hover:bg-muted/80 border border-transparent hover:border-border/50'
                                    }
                                `}
                title={event ? event.name : ''}
              >
                {isEvent && !isToday && (
                  <div className="absolute top-1 right-1">
                    <Star className="h-2.5 w-2.5 fill-mouride-teal text-mouride-teal" />
                  </div>
                )}

                <span
                  className={`text-base md:text-lg font-bold leading-none ${isToday ? 'text-white' : isEvent ? 'text-mouride-teal' : 'text-foreground group-hover:text-mouride-green'}`}
                >
                  {day.hijri.day}
                </span>
                <span
                  className={`text-[9px] md:text-[10px] font-medium mt-0.5 ${isToday ? 'text-white/70' : isEvent ? 'text-mouride-teal/70' : 'text-muted-foreground'}`}
                >
                  {day.gregorian.getDate()}/
                  {(day.gregorian.getMonth() + 1).toString().padStart(2, '0')}
                </span>
                {isEvent && (
                  <span className="text-[7px] md:text-[8px] leading-tight mt-0.5 px-0.5 text-center line-clamp-1 max-w-full font-medium text-mouride-teal">
                    {event.name}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="px-5 py-3 border-t border-border/50 flex justify-center gap-5 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-mouride-green rounded-full" />
          <span>Aujourd&apos;hui</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-mouride-teal/60 rounded-full border border-mouride-teal/30" />
          <span>Événement</span>
        </div>
      </div>
    </div>
  );
}
