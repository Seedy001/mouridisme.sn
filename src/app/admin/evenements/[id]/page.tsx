'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEventById, useUpdateEvent } from '@/hooks/useEvents';
import { PageHeader } from '@/components/admin/PageHeader';
import { EventForm } from '@/components/admin/forms/EventForm';
import { toast } from 'sonner';
import type { EventSchema } from '@/validations/event.schema';

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: event, isLoading } = useEventById(id);
  const updateEvent = useUpdateEvent();

  const handleSubmit = async (data: EventSchema) => {
    try {
      await updateEvent.mutateAsync({ id, event: data });
      toast.success('Événement mis à jour');
      router.push('/admin/evenements');
    } catch {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  if (!event) {
    return <div className="py-12 text-center text-muted-foreground">Événement non trouvé</div>;
  }

  return (
    <div>
      <PageHeader title="Modifier l'événement" description={event.title} />
      <EventForm initialData={event} onSubmit={handleSubmit} isLoading={updateEvent.isPending} />
    </div>
  );
}
