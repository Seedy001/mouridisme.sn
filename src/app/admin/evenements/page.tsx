'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAllEventsAdmin, useDeleteEvent } from '@/hooks/useEvents';
import { PageHeader } from '@/components/admin/PageHeader';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { DeleteDialog } from '@/components/admin/DeleteDialog';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Event } from '@/types/database';

export default function EventsAdminPage() {
  const { data: events, isLoading } = useAllEventsAdmin();
  const deleteEvent = useDeleteEvent();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteEvent.mutateAsync(deleteId);
      toast.success('Événement supprimé');
      setDeleteId(null);
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const columns: Column<Event>[] = [
    { key: 'title', label: 'Titre' },
    { key: 'event_type', label: 'Type', render: (e) => e.event_type || '-' },
    { key: 'hijri_date', label: 'Date Hijri', render: (e) => e.hijri_date || '-' },
    {
      key: 'event_date',
      label: 'Date',
      render: (e) => new Date(e.event_date).toLocaleDateString('fr-FR'),
    },
    { key: 'location', label: 'Lieu', render: (e) => e.location || '-' },
    {
      key: 'is_recurring',
      label: 'Récurrent',
      render: (e) => e.is_recurring ? 'Oui' : 'Non',
    },
    {
      key: 'is_published',
      label: 'Statut',
      render: (e) => <StatusBadge status={e.is_published ? 'published' : 'draft'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (e) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/admin/evenements/${e.id}`}>
              <Pencil className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(e.id)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  return (
    <div>
      <PageHeader
        title="Événements"
        description="Gérer les événements du calendrier"
        actionLabel="Nouvel événement"
        actionHref="/admin/evenements/nouveau"
      />
      <DataTable columns={columns} data={events || []} searchKey="title" searchPlaceholder="Rechercher un événement..." />
      <DeleteDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteEvent.isPending}
      />
    </div>
  );
}
