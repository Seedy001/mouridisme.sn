'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAllArticles } from '@/hooks/useArticles';
import { useKhalifes } from '@/hooks/useKhalifes';
import { useAllEventsAdmin } from '@/hooks/useEvents';
import { useContacts } from '@/hooks/useContacts';
import { FileText, Users, Calendar, Mail, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const { data: articlesData } = useAllArticles({ pageSize: 5 });
  const { data: khalifes } = useKhalifes();
  const { data: events } = useAllEventsAdmin();
  const { data: contacts } = useContacts();

  const unreadContacts = contacts?.filter((c) => !c.is_read).length ?? 0;
  const upcomingEvents = events
    ?.filter((e) => new Date(e.event_date) >= new Date())
    .sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime())
    .slice(0, 3);

  const stats = [
    { label: 'Articles', value: articlesData?.count ?? 0, icon: FileText, href: '/admin/articles' },
    { label: 'Khalifes', value: khalifes?.length ?? 0, icon: Users, href: '/admin/khalifes' },
    { label: 'Événements', value: events?.length ?? 0, icon: Calendar, href: '/admin/evenements' },
    { label: 'Messages non lus', value: unreadContacts, icon: Mail, href: '/admin/contacts' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Vue d&apos;ensemble du site Mouridisme.SN</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Articles récents</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/articles/nouveau">
                <Plus className="h-4 w-4 mr-1" /> Nouveau
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {articlesData?.data.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucun article</p>
            ) : (
              <div className="space-y-3">
                {articlesData?.data.slice(0, 5).map((article) => (
                  <div key={article.id} className="flex items-center justify-between">
                    <div>
                      <Link href={`/admin/articles/${article.id}`} className="text-sm font-medium hover:underline">
                        {article.title}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {article.is_published ? 'Publié' : 'Brouillon'} - {new Date(article.created_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Prochains événements</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/evenements/nouveau">
                <Plus className="h-4 w-4 mr-1" /> Nouveau
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {!upcomingEvents || upcomingEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aucun événement à venir</p>
            ) : (
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between">
                    <div>
                      <Link href={`/admin/evenements/${event.id}`} className="text-sm font-medium hover:underline">
                        {event.title}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {new Date(event.event_date).toLocaleDateString('fr-FR')} - {event.location || 'Non défini'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
