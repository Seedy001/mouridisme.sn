'use client';

import { useParams, useRouter } from 'next/navigation';
import { useKhassidaById, useUpdateKhassida } from '@/hooks/useKhassidas';
import { PageHeader } from '@/components/admin/PageHeader';
import { KhassidaForm } from '@/components/admin/forms/KhassidaForm';
import { toast } from 'sonner';
import type { KhassidaSchema } from '@/validations/khassida.schema';

export default function EditKhassidaPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: khassida, isLoading } = useKhassidaById(id);
  const updateKhassida = useUpdateKhassida();

  const handleSubmit = async (data: KhassidaSchema) => {
    try {
      await updateKhassida.mutateAsync({ id, khassida: data });
      toast.success('Khassida mise à jour');
      router.push('/admin/khassidas');
    } catch {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  if (!khassida) {
    return <div className="py-12 text-center text-muted-foreground">Khassida non trouvée</div>;
  }

  return (
    <div>
      <PageHeader title="Modifier la khassida" description={khassida.title} />
      <KhassidaForm initialData={khassida} onSubmit={handleSubmit} isLoading={updateKhassida.isPending} />
    </div>
  );
}
