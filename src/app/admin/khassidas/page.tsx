'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAllKhassidas, useDeleteKhassida } from '@/hooks/useKhassidas';
import { PageHeader } from '@/components/admin/PageHeader';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { DeleteDialog } from '@/components/admin/DeleteDialog';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, FileText } from 'lucide-react';
import { toast } from 'sonner';
import type { Khassida } from '@/types/database';

export default function KhassidasAdminPage() {
  const { data: khassidas, isLoading } = useAllKhassidas();
  const deleteKhassida = useDeleteKhassida();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteKhassida.mutateAsync(deleteId);
      toast.success('Khassida supprimée');
      setDeleteId(null);
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const columns: Column<Khassida>[] = [
    { key: 'title', label: 'Titre' },
    { key: 'author', label: 'Auteur' },
    {
      key: 'language',
      label: 'Langue',
      render: (k) => ({ ar: 'Arabe', wolof: 'Wolof', fr: 'Français' }[k.language] || k.language),
    },
    {
      key: 'pdf_url',
      label: 'PDF',
      render: (k) => k.pdf_url
        ? <a href={k.pdf_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline text-sm"><FileText className="h-3.5 w-3.5" />Voir</a>
        : <span className="text-muted-foreground text-sm">—</span>,
    },
    {
      key: 'is_published',
      label: 'Statut',
      render: (k) => <StatusBadge status={k.is_published ? 'published' : 'draft'} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (k) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/admin/khassidas/${k.id}`}>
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
        title="Khassidas"
        description="Gérer les khassidas du site"
        actionLabel="Nouvelle khassida"
        actionHref="/admin/khassidas/nouveau"
      />
      <DataTable
        columns={columns}
        data={khassidas || []}
        searchKey="title"
        searchPlaceholder="Rechercher une khassida..."
      />
      <DeleteDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteKhassida.isPending}
      />
    </div>
  );
}
