'use client';

import { useState, useEffect } from 'react';
import { getHijriDate, getHijriMonthGrid, HIJRI_MONTHS_FR } from '@/lib/hijri';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvents } from '@/hooks/useEvents';

export function HijriCalendar() {
    const { data: events } = useEvents();
    const [viewDate, setViewDate] = useState<{ month: number, year: number } | null>(null);
    const [days, setDays] = useState<any[]>([]);

    useEffect(() => {
        // Init with today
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

    if (!viewDate) return <div className="p-8 text-center">Chargement du calendrier...</div>;

    const currentMonthName = HIJRI_MONTHS_FR[viewDate.month - 1];

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-mouride-green p-6 flex items-center justify-between text-white">
                <Button variant="ghost" size="icon" onClick={() => changeMonth(-1)} className="hover:bg-white/20 text-white">
                    <ChevronLeft className="h-6 w-6" />
                </Button>

                <div className="text-center">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold">
                        {currentMonthName} {viewDate.year}
                    </h2>
                    <p className="opacity-80 text-sm mt-1">Hégire</p>
                </div>

                <Button variant="ghost" size="icon" onClick={() => changeMonth(1)} className="hover:bg-white/20 text-white">
                    <ChevronRight className="h-6 w-6" />
                </Button>
            </div>

            {/* Grid */}
            <div className="p-6">
                <div className="grid grid-cols-7 gap-2 mb-4">
                    {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(d => (
                        <div key={d} className="text-center text-sm font-bold text-gray-400 uppercase tracking-wider">
                            {d}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                    {/* Empty slots for start offset */}
                    {Array.from({ length: days[0]?.gregorian.getDay() || 0 }).map((_, i) => (
                        <div key={`empty-${i}`} className="aspect-square" />
                    ))}

                    {days.map((day, i) => {
                        const isToday = new Date().toDateString() === day.gregorian.toDateString();

                        // Check if this day is an event
                        const event = events?.find((e: any) =>
                            e.hijriDay === day.hijri.day && e.hijriMonth === day.hijri.month
                        );

                        const isEvent = !!event;

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.01 }}
                                className={`
                                    relative aspect-square rounded-xl flex flex-col items-center justify-center border cursor-pointer transition-colors group
                                    ${isToday
                                        ? 'bg-mouride-gold text-white border-mouride-gold shadow-md'
                                        : isEvent
                                            ? 'bg-mouride-green text-white border-mouride-green'
                                            : 'bg-white border-gray-100 hover:border-mouride-green/50 hover:bg-mouride-green/5'
                                    }
                                `}
                                title={event ? event.name : ''}
                            >
                                {isEvent && !isToday && (
                                    <div className="absolute top-1 right-1 opacity-50">
                                        <Star className="h-2 w-2 fill-current" />
                                    </div>
                                )}

                                <span className={`text-xl font-bold ${isToday || isEvent ? 'text-white' : 'text-gray-900 group-hover:text-mouride-green'}`}>
                                    {day.hijri.day}
                                </span>
                                <span className={`text-[10px] uppercase font-medium mt-1 ${isToday || isEvent ? 'text-white/80' : 'text-gray-400'}`}>
                                    {day.gregorian.getDate()} {day.gregorian.toLocaleString('fr-SN', { month: 'short' })}
                                </span>
                                {isEvent && (
                                    <span className="text-[8px] leading-tight text-white mt-1 px-1 text-center line-clamp-2 max-w-full">
                                        {event.name}
                                    </span>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 text-center text-sm text-gray-500">
                <div className="flex justify-center gap-4 mb-2">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-mouride-gold rounded-full"></div> Aujourd'hui</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-mouride-green rounded-full"></div> Événement</div>
                </div>
            </div>
        </div>
    );
}
