'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAllArticles, useDeleteArticle } from '@/hooks/useArticles';
import { PageHeader } from '@/components/admin/PageHeader';
import { DataTable, type Column } from '@/components/admin/DataTable';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { DeleteDialog } from '@/components/admin/DeleteDialog';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Article } from '@/types/database';

export default function ArticlesAdminPage() {
  const { data: articlesData, isLoading } = useAllArticles({ pageSize: 100 });
  const deleteArticle = useDeleteArticle();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteArticle.mutateAsync(deleteId);
      toast.success('Article supprimé');
      setDeleteId(null);
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const columns: Column<Article>[] = [
    { key: 'title', label: 'Titre' },
    {
      key: 'category',
      label: 'Catégorie',
      render: (a) => a.category?.name || '-',
    },
    { key: 'author', label: 'Auteur' },
    {
      key: 'is_published',
      label: 'Statut',
      render: (a) => <StatusBadge status={a.is_published ? 'published' : 'draft'} />,
    },
    {
      key: 'created_at',
      label: 'Date',
      render: (a) => new Date(a.created_at).toLocaleDateString('fr-FR'),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (a) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/admin/articles/${a.id}`}>
              <Pencil className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(a.id)}>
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
        title="Articles"
        description="Gérer les articles du site"
        actionLabel="Nouvel article"
        actionHref="/admin/articles/nouveau"
      />
      <DataTable columns={columns} data={articlesData?.data || []} searchKey="title" searchPlaceholder="Rechercher un article..." />
      <DeleteDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteArticle.isPending}
      />
    </div>
  );
}
