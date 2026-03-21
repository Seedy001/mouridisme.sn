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
    description:
      'Dates du Grand Magal, Gamou, Korité et tous les événements mourides avec compte à rebours.',
  },
};

const eventsJsonLd = MOURIDE_EVENTS.map(event => ({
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
    <main className="min-h-screen bg-background pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-mouride-green/10 text-mouride-green px-4 py-1.5 rounded-full border border-mouride-green/20 text-sm font-semibold mb-5">
            <span className="w-1.5 h-1.5 bg-mouride-green rounded-full animate-pulse" />
            Calendrier Hégirien
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Calendrier Mouride
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Suivons ensemble le temps sacré. Retrouvez ici les dates hégiriennes et le compte à
            rebours des grands moments de la communauté.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Sidebar / Countdown */}
          <div className="lg:col-span-1 space-y-6">
            <EventCountdown />

            <div className="rounded-2xl border border-border/50 bg-card p-5">
              <h3 className="font-bold text-foreground mb-4 pb-3 border-b border-border/50">
                Les Mois Sacrés
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center justify-between text-muted-foreground">
                  <span>Mouharram</span>
                  <span className="text-[11px] bg-muted px-2 py-0.5 rounded-md font-medium">
                    1er Mois
                  </span>
                </li>
                <li className="flex items-center justify-between font-medium text-mouride-green">
                  <span>Rajab</span>
                  <span className="text-[11px] bg-mouride-green/10 text-mouride-green px-2 py-0.5 rounded-md">
                    Mois de Dieu
                  </span>
                </li>
                <li className="flex items-center justify-between text-muted-foreground">
                  <span>Dhu al-Qi&apos;dah</span>
                  <span className="text-[11px] bg-muted px-2 py-0.5 rounded-md font-medium">
                    Repos
                  </span>
                </li>
                <li className="flex items-center justify-between text-muted-foreground">
                  <span>Dhu al-Hijjah</span>
                  <span className="text-[11px] bg-muted px-2 py-0.5 rounded-md font-medium">
                    Pèlerinage
                  </span>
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
