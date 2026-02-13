'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useKhalifes, useDeleteKhalife } from '@/hooks/useKhalifes';
import { PageHeader } from '@/components/admin/PageHeader';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { DeleteDialog } from '@/components/admin/DeleteDialog';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Khalife } from '@/types/database';

export default function KhalifesAdminPage() {
  const { data: khalifes, isLoading } = useKhalifes();
  const deleteKhalife = useDeleteKhalife();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteKhalife.mutateAsync(deleteId);
      toast.success('Khalife supprimé');
      setDeleteId(null);
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const columns: Column<Khalife>[] = [
    {
      key: 'photo',
      label: 'Photo',
      render: (k) =>
        k.photo ? (
          <img src={k.photo} alt={k.name} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-xs">
            {k.name[0]}
          </div>
        ),
    },
    { key: 'name', label: 'Nom' },
    { key: 'title', label: 'Titre', render: (k) => k.title || '-' },
    {
      key: 'reign',
      label: 'Période',
      render: (k) => {
        if (!k.reign_start) return '-';
        return k.reign_end ? `${k.reign_start} - ${k.reign_end}` : `${k.reign_start} - présent`;
      },
    },
    {
      key: 'is_current',
      label: 'Actuel',
      render: (k) => <StatusBadge status={k.is_current ? 'active' : 'inactive'} />,
    },
    { key: 'order_index', label: 'Ordre' },
    {
      key: 'actions',
      label: 'Actions',
      render: (k) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/admin/khalifes/${k.id}`}>
              <Pencil className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(k.id)}>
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
        title="Khalifes"
        description="Gérer les khalifes généraux"
        actionLabel="Nouveau khalife"
        actionHref="/admin/khalifes/nouveau"
      />
      <DataTable columns={columns} data={khalifes || []} searchKey="name" searchPlaceholder="Rechercher un khalife..." />
      <DeleteDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteKhalife.isPending}
      />
    </div>
  );
}
