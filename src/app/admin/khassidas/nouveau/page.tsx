'use client';

import { useRouter } from 'next/navigation';
import { useCreateKhassida } from '@/hooks/useKhassidas';
import { PageHeader } from '@/components/admin/PageHeader';
import { KhassidaForm } from '@/components/admin/forms/KhassidaForm';
import { toast } from 'sonner';
import type { KhassidaSchema } from '@/validations/khassida.schema';

export default function NewKhassidaPage() {
  const router = useRouter();
  const createKhassida = useCreateKhassida();

  const handleSubmit = async (data: KhassidaSchema) => {
    try {
      await createKhassida.mutateAsync(data);
      toast.success('Khassida créée avec succès');
      router.push('/admin/khassidas');
    } catch {
      toast.error('Erreur lors de la création');
    }
  };

  return (
    <div>
      <PageHeader title="Nouvelle khassida" description="Ajouter une khassida avec upload PDF vers R2" />
      <KhassidaForm onSubmit={handleSubmit} isLoading={createKhassida.isPending} />
    </div>
  );
}
