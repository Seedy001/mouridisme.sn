import { Metadata } from 'next';
import { SITE_CONFIG, MOURIDE_EVENTS } from '@/lib/constants';
import { HijriCalendar } from '@/components/calendar/HijriCalendar';
import { EventCountdown } from '@/components/calendar/EventCountdown';

export const metadata: Metadata = {
    title: 'Calendrier Mouride - Dates du Magal, Gamou et Événements Islamiques',
    description:
        'Calendrier hégirien et dates des grands événements mourides : Grand Magal de Touba, Magal de Porokhane, Gamou, Korité, Tabaski. Compte à rebours en temps réel.',
    openGraph: {
        title: 'Calendrier Mouride - Événements Islamiques',
        description: 'Dates du Grand Magal, Gamou, Korité et tous les événements mourides avec compte à rebours.',
    },
};

const eventsJsonLd = MOURIDE_EVENTS.map((event) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    organizer: {
        '@type': 'Organization',
        name: 'Confrérie Mouride',
        url: SITE_CONFIG.url,
    },
    location: {
        '@type': 'Place',
        name: 'Touba',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Touba',
            addressCountry: 'SN',
        },
    },
}));

export default function CalendarPage() {
    return (
        <main className="min-h-screen bg-[#F9FAFB] pt-28 pb-16">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <header className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-mouride-green-dark mb-4 drop-shadow-sm">
                        Calendrier Mouride
                    </h1>
                    <p className="text-lg text-gray-600">
                        Suivons ensemble le temps sacré. Retrouvez ici les dates hégiriennes et le compte à rebours des grands moments de la communauté.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Sidebar / Countdown */}
                    <div className="lg:col-span-1 space-y-8">
                        <EventCountdown />

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-lg text-mouride-green-dark mb-4 border-b border-gray-100 pb-2">
                                Les Mois Sacrés
                            </h3>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center justify-between">
                                    <span>Mouharram</span>
                                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">1er Mois</span>
                                </li>
                                <li className="flex items-center justify-between font-medium text-mouride-gold">
                                    <span>Rajab</span>
                                    <span className="text-xs bg-mouride-gold/10 px-2 py-1 rounded">Mois de Dieu</span>
                                </li>
                                <li className="flex items-center justify-between">
                                    <span>Dhu al-Qi'dah</span>
                                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">Repos</span>
                                </li>
                                <li className="flex items-center justify-between">
                                    <span>Dhu al-Hijjah</span>
                                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">Pèlerinage</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Main Calendar */}
                    <div className="lg:col-span-2">
                        <HijriCalendar />
                    </div>
                </div>
            </div>
        </main>
    );
}
