'use client';

import { useRouter } from 'next/navigation';
import { useCreateEvent } from '@/hooks/useEvents';
import { PageHeader } from '@/components/admin/PageHeader';
import { EventForm } from '@/components/admin/forms/EventForm';
import { toast } from 'sonner';
import type { EventSchema } from '@/validations/event.schema';

export default function NewEventPage() {
  const router = useRouter();
  const createEvent = useCreateEvent();

  const handleSubmit = async (data: EventSchema) => {
    try {
      await createEvent.mutateAsync(data);
      toast.success('Événement créé avec succès');
      router.push('/admin/evenements');
    } catch {
      toast.error('Erreur lors de la création');
    }
  };

  return (
    <div>
      <PageHeader title="Nouvel événement" description="Créer un nouvel événement" />
      <EventForm onSubmit={handleSubmit} isLoading={createEvent.isPending} />
    </div>
  );
}
