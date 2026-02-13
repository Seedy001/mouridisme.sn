'use client';

import { useRouter } from 'next/navigation';
import { useCreateKhalife } from '@/hooks/useKhalifes';
import { PageHeader } from '@/components/admin/PageHeader';
import { KhalifeForm } from '@/components/admin/forms/KhalifeForm';
import { toast } from 'sonner';

export default function NewKhalifePage() {
  const router = useRouter();
  const createKhalife = useCreateKhalife();

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      await createKhalife.mutateAsync(data);
      toast.success('Khalife créé avec succès');
      router.push('/admin/khalifes');
    } catch {
      toast.error('Erreur lors de la création');
    }
  };

  return (
    <div>
      <PageHeader title="Nouveau khalife" description="Ajouter un nouveau khalife général" />
      <KhalifeForm onSubmit={handleSubmit} isLoading={createKhalife.isPending} />
    </div>
  );
}
