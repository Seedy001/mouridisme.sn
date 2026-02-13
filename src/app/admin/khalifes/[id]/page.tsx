'use client';

import { useParams, useRouter } from 'next/navigation';
import { useKhalifeById, useUpdateKhalife } from '@/hooks/useKhalifes';
import { PageHeader } from '@/components/admin/PageHeader';
import { KhalifeForm } from '@/components/admin/forms/KhalifeForm';
import { toast } from 'sonner';

export default function EditKhalifePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: khalife, isLoading } = useKhalifeById(id);
  const updateKhalife = useUpdateKhalife();

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      await updateKhalife.mutateAsync({ id, khalife: data });
      toast.success('Khalife mis à jour');
      router.push('/admin/khalifes');
    } catch {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  if (!khalife) {
    return <div className="py-12 text-center text-muted-foreground">Khalife non trouvé</div>;
  }

  return (
    <div>
      <PageHeader title="Modifier le khalife" description={khalife.name} />
      <KhalifeForm initialData={khalife} onSubmit={handleSubmit} isLoading={updateKhalife.isPending} />
    </div>
  );
}
